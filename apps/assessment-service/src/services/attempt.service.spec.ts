import { CourseEntitlementService } from '@app/common';
import { of, throwError } from 'rxjs';
import { AttemptService } from './attempt.service';

/**
 * The quiz attempt lifecycle: `start` must never leak an answer key, and
 * `submit` must grade with point weighting, gate first-pass XP, and stay
 * resilient when the XP grant to user-service fails.
 */

/**
 * Ordered heterogeneous Drizzle stand-in. `selects`/`inserts`/`updates` are
 * consumed in call order; `insertedValues` captures what was written.
 */
function fakeDb(
  opts: {
    selects?: unknown[][];
    inserts?: unknown[][];
    updates?: unknown[][];
  } = {},
) {
  const selects = opts.selects ?? [];
  const inserts = opts.inserts ?? [];
  const updates = opts.updates ?? [];
  let si = 0;
  let ii = 0;
  let ui = 0;
  const insertedValues: unknown[] = [];
  const db = {
    select: () => {
      const idx = si++;
      const node: Record<string, unknown> = {};
      for (const m of [
        'from',
        'leftJoin',
        'innerJoin',
        'where',
        'orderBy',
        'groupBy',
        'limit',
        'offset',
      ]) {
        node[m] = () => node;
      }
      node.then = (
        res: (v: unknown) => unknown,
        rej: (r: unknown) => unknown,
      ) => Promise.resolve(selects[idx] ?? []).then(res, rej);
      return node;
    },
    insert: () => ({
      values: (v: unknown) => {
        insertedValues.push(v);
        const idx = ii++;
        return {
          returning: () => Promise.resolve(inserts[idx] ?? []),
          then: (res: (v: unknown) => unknown, rej: (r: unknown) => unknown) =>
            Promise.resolve(undefined).then(res, rej),
        };
      },
    }),
    update: () => ({
      set: () => ({
        where: () => ({
          returning: () => Promise.resolve(updates[ui++] ?? []),
        }),
      }),
    }),
    // The submit claim runs in a transaction; the stand-in runs it inline.
    execute: () => Promise.resolve([]),
    transaction: <T>(fn: (tx: unknown) => Promise<T>): Promise<T> => fn(db),
  };
  return { db, insertedValues };
}

const entitlements = {
  assertCanReadLesson: jest.fn().mockResolvedValue(undefined),
} as unknown as CourseEntitlementService;

/** ClientProxy whose ADD_XP send succeeds (of) or fails (throwError). */
function userClient(ok = true) {
  return {
    send: jest
      .fn()
      .mockReturnValue(ok ? of({}) : throwError(() => new Error('down'))),
  };
}

const numericQ = (id: string, value: number, points = 1, order = 0) => ({
  id,
  type: 'numeric',
  question: `q${id}`,
  explanation: null,
  correctAnswer: { value },
  points,
  order,
});

beforeEach(() => jest.clearAllMocks());

describe('AttemptService.start', () => {
  it('throws 404 when the quiz is missing', async () => {
    const { db } = fakeDb({ selects: [[]] });
    const service = new AttemptService(
      db as never,
      userClient() as never,
      entitlements,
    );
    await expect(service.start('u1', 'q1')).rejects.toMatchObject({
      error: { statusCode: 404 },
    });
  });

  it('throws 400 when the quiz has no questions', async () => {
    const { db } = fakeDb({ selects: [[{ id: 'q1', lessonId: 'l1' }], []] });
    const service = new AttemptService(
      db as never,
      userClient() as never,
      entitlements,
    );
    await expect(service.start('u1', 'q1')).rejects.toMatchObject({
      error: { statusCode: 400 },
    });
  });

  it('returns the quiz with answer keys stripped', async () => {
    const quiz = { id: 'q1', lessonId: 'l1', title: 'Quiz' };
    const questions = [
      {
        id: 'qq1',
        type: 'multiple_choice',
        question: 'Pick',
        points: 1,
        order: 0,
        correctAnswer: { secret: true },
      },
    ];
    const options = [{ id: 'o1', questionId: 'qq1', answer: 'A' }];
    const { db } = fakeDb({
      selects: [[quiz], questions, options],
      inserts: [[{ id: 'a1' }]],
    });
    const service = new AttemptService(
      db as never,
      userClient() as never,
      entitlements,
    );

    const res = await service.start('u1', 'q1');
    const q = res.questions[0] as unknown as Record<string, unknown> & {
      options: Record<string, unknown>[];
    };

    expect(q).not.toHaveProperty('correctAnswer');
    expect(q.options).toEqual([{ id: 'o1', answer: 'A' }]);
    expect(q.options[0]).not.toHaveProperty('isCorrect');
  });
});

describe('AttemptService option order', () => {
  it('shuffles per attempt, grades by id, and reviews in the served order', async () => {
    const quiz = [{ id: 'q1', lessonId: 'l1', xpReward: 0 }];
    const questions = [
      { id: 'qq1', type: 'multiple_choice', question: 'Pick', points: 1 },
    ];
    // Authored with the correct option first.
    const options = ['o1', 'o2', 'o3', 'o4'].map((id, i) => ({
      id,
      questionId: 'qq1',
      answer: `answer ${id}`,
      isCorrect: i === 0,
    }));
    const positions = new Set<number>();
    for (let n = 0; n < 40; n++) {
      const id = `attempt-${n}`;
      const attempt = { id, userId: 'u1', quizId: 'q1', completedAt: null };
      const { db } = fakeDb({
        selects: [
          quiz,
          questions,
          options,
          [attempt],
          quiz,
          questions,
          options,
        ],
        inserts: [[attempt]],
        updates: [[attempt]],
      });
      const service = new AttemptService(
        db as never,
        userClient() as never,
        entitlements,
      );
      const started = await service.start('u1', 'q1');
      const served = started.questions[0].options.map((o) => o.id);
      expect(JSON.stringify(started)).not.toContain('isCorrect');
      positions.add(served.indexOf('o1'));

      const res = await service.submit('u1', id, [
        { questionId: 'qq1', selectedOptionId: 'o1' },
      ] as never);
      expect(res.score).toBe(100);
      expect(res.review[0].options.map((o) => o.id)).toEqual(served);
    }
    expect(positions.size).toBe(4);
  });
});

describe('AttemptService.submit guards', () => {
  const svc = (selects: unknown[][]) =>
    new AttemptService(
      fakeDb({ selects }).db as never,
      userClient() as never,
      entitlements,
    );

  it('throws 404 when the attempt is missing', async () => {
    await expect(svc([[]]).submit('u1', 'a1', [])).rejects.toMatchObject({
      error: { statusCode: 404 },
    });
  });

  it('throws 400 when the attempt belongs to another user', async () => {
    const attempt = [
      { id: 'a1', userId: 'someone-else', quizId: 'q1', completedAt: null },
    ];
    await expect(svc([attempt]).submit('u1', 'a1', [])).rejects.toMatchObject({
      error: { statusCode: 400 },
    });
  });

  it('throws 400 when the attempt is already submitted', async () => {
    const attempt = [
      { id: 'a1', userId: 'u1', quizId: 'q1', completedAt: new Date() },
    ];
    await expect(svc([attempt]).submit('u1', 'a1', [])).rejects.toMatchObject({
      error: { statusCode: 400 },
    });
  });

  it('throws 404 when the quiz is missing', async () => {
    const attempt = [
      { id: 'a1', userId: 'u1', quizId: 'q1', completedAt: null },
    ];
    await expect(
      svc([attempt, []]).submit('u1', 'a1', []),
    ).rejects.toMatchObject({ error: { statusCode: 404 } });
  });

  it('throws 400 for an answer whose question is not in the quiz', async () => {
    const attempt = [
      {
        id: 'a1',
        userId: 'u1',
        quizId: 'q1',
        totalQuestions: 1,
        completedAt: null,
      },
    ];
    const quiz = [{ id: 'q1', lessonId: 'l1', xpReward: 25 }];
    const questions = [numericQ('qq1', 5)];
    const service = svc([attempt, quiz, questions, []]);
    await expect(
      service.submit('u1', 'a1', [
        { questionId: 'ghost', answerData: { value: 5 } },
      ] as never),
    ).rejects.toMatchObject({ error: { statusCode: 400 } });
  });
});

describe('AttemptService.submit scoring and XP', () => {
  const attempt = (n: number) => [
    {
      id: 'a1',
      userId: 'u1',
      quizId: 'q1',
      totalQuestions: n,
      completedAt: null,
    },
  ];
  const quiz = [{ id: 'q1', lessonId: 'l1', xpReward: 25 }];

  it('scores a fully-correct attempt at 100%, passes, and awards first-pass XP', async () => {
    const questions = [numericQ('qq1', 5, 1, 0), numericQ('qq2', 10, 1, 1)];
    const { db } = fakeDb({
      selects: [attempt(2), quiz, questions, [], []], // ..., allOptions, prior-attempts
      updates: [[{ id: 'a1', score: 100 }]],
    });
    const uc = userClient(true);
    const service = new AttemptService(db as never, uc as never, entitlements);

    const res = await service.submit('u1', 'a1', [
      { questionId: 'qq1', answerData: { value: 5 } },
      { questionId: 'qq2', answerData: { value: 10 } },
    ] as never);

    expect(res.score).toBe(100);
    expect(res.passed).toBe(true);
    expect(res.correctAnswers).toBe(2);
    expect(res.earnedPoints).toBe(2);
    expect(res.totalPoints).toBe(2);
    expect(res.needsReview).toBe(0);
    expect(res.xpAwarded).toBe(25);
    // Assert the patterns, not the call count — the same first-pass gate now
    // also raises a notification.
    expect(uc.send).toHaveBeenCalledWith('user.add_xp', {
      userId: 'u1',
      amount: 25,
    });
    expect(uc.send).toHaveBeenCalledWith(
      'user.notification.create',
      expect.objectContaining({ userId: 'u1', type: 'quiz_passed' }),
    );
  });

  it('weights the score by question points', async () => {
    // 3-point question right, 1-point wrong -> 3/4 -> 75% -> pass.
    const questions = [numericQ('qq1', 5, 3, 0), numericQ('qq2', 10, 1, 1)];
    const { db } = fakeDb({
      selects: [attempt(2), quiz, questions, [], []],
      updates: [[{ id: 'a1', score: 75 }]],
    });
    const service = new AttemptService(
      db as never,
      userClient() as never,
      entitlements,
    );

    const res = await service.submit('u1', 'a1', [
      { questionId: 'qq1', answerData: { value: 5 } },
      { questionId: 'qq2', answerData: { value: 999 } },
    ] as never);

    expect(res.earnedPoints).toBe(3);
    expect(res.totalPoints).toBe(4);
    expect(res.score).toBe(75);
    expect(res.passed).toBe(true);
  });

  it('fails below 70% and awards no XP', async () => {
    const questions = [numericQ('qq1', 5, 1, 0), numericQ('qq2', 10, 1, 1)];
    const { db } = fakeDb({
      selects: [attempt(2), quiz, questions, []],
      updates: [[{ id: 'a1' }]],
    });
    const uc = userClient();
    const service = new AttemptService(db as never, uc as never, entitlements);

    const res = await service.submit('u1', 'a1', [
      { questionId: 'qq1', answerData: { value: 0 } },
      { questionId: 'qq2', answerData: { value: 0 } },
    ] as never);

    expect(res.score).toBe(0);
    expect(res.passed).toBe(false);
    expect(res.xpAwarded).toBe(0);
    expect(uc.send).not.toHaveBeenCalled();
  });

  it('takes the first answer when a question is answered twice', async () => {
    const questions = [numericQ('qq1', 5, 1, 0)];
    const { db, insertedValues } = fakeDb({
      selects: [attempt(1), quiz, questions, [], []],
      updates: [[{ id: 'a1' }]],
    });
    const service = new AttemptService(
      db as never,
      userClient() as never,
      entitlements,
    );

    const res = await service.submit('u1', 'a1', [
      { questionId: 'qq1', answerData: { value: 5 } }, // first: correct
      { questionId: 'qq1', answerData: { value: 999 } }, // duplicate: ignored
    ] as never);

    expect(res.correctAnswers).toBe(1);
    expect(res.score).toBe(100);
    // One batch insert holding one answer row.
    expect(insertedValues).toEqual([
      [expect.objectContaining({ questionId: 'qq1' })],
    ]);
  });

  it('does not re-award XP when the user already passed this quiz before', async () => {
    const questions = [numericQ('qq1', 5, 1, 0)];
    const priorPass = [{ id: 'older', score: 90 }];
    const { db } = fakeDb({
      selects: [attempt(1), quiz, questions, [], priorPass],
      updates: [[{ id: 'a1' }]],
    });
    const uc = userClient();
    const service = new AttemptService(db as never, uc as never, entitlements);

    const res = await service.submit('u1', 'a1', [
      { questionId: 'qq1', answerData: { value: 5 } },
    ] as never);

    expect(res.passed).toBe(true);
    expect(res.xpAwarded).toBe(0);
    expect(uc.send).not.toHaveBeenCalled();
  });

  it('still completes the submission when the XP grant fails', async () => {
    const questions = [numericQ('qq1', 5, 1, 0)];
    const { db } = fakeDb({
      selects: [attempt(1), quiz, questions, [], []],
      updates: [[{ id: 'a1' }]],
    });
    const service = new AttemptService(
      db as never,
      userClient(false) as never,
      entitlements,
    );

    const res = await service.submit('u1', 'a1', [
      { questionId: 'qq1', answerData: { value: 5 } },
    ] as never);

    expect(res.passed).toBe(true);
    expect(res.xpAwarded).toBe(0); // grant failed, but the attempt still scored
  });

  it('flags an ungradeable answer for review instead of marking it wrong', async () => {
    // short_answer with no accepted list -> requiresReview, never silently 0.
    const questions = [
      {
        id: 'qq1',
        type: 'short_answer',
        question: 'Explain',
        explanation: null,
        correctAnswer: {},
        points: 1,
        order: 0,
      },
    ];
    const { db } = fakeDb({
      selects: [attempt(1), quiz, questions, []],
      updates: [[{ id: 'a1' }]],
    });
    const service = new AttemptService(
      db as never,
      userClient() as never,
      entitlements,
    );

    const res = await service.submit('u1', 'a1', [
      { questionId: 'qq1', answerData: { text: 'anything' } },
    ] as never);

    expect(res.needsReview).toBe(1);
    expect(res.correctAnswers).toBe(0);
    expect(res.passed).toBe(false);
  });
});

describe('AttemptService.submit claim', () => {
  it('refuses a submit that loses the race, writing no answers or XP', async () => {
    // Passed the completedAt fast path, but a parallel submit claimed it first:
    // the conditional UPDATE returns no row.
    const attempt = [
      {
        id: 'a1',
        userId: 'u1',
        quizId: 'q1',
        totalQuestions: 1,
        completedAt: null,
      },
    ];
    const quiz = [{ id: 'q1', lessonId: 'l1', xpReward: 25 }];
    const { db, insertedValues } = fakeDb({
      selects: [attempt, quiz, [numericQ('qq1', 5)], []],
      updates: [[]],
    });
    const uc = userClient();
    const service = new AttemptService(db as never, uc as never, entitlements);

    await expect(
      service.submit('u1', 'a1', [
        { questionId: 'qq1', answerData: { value: 5 } },
      ] as never),
    ).rejects.toMatchObject({ error: { statusCode: 400 } });
    expect(insertedValues).toHaveLength(0);
    expect(uc.send).not.toHaveBeenCalled();
  });
});

describe('AttemptService.review', () => {
  const done = {
    id: 'a1',
    quizId: 'q1',
    userId: 'u1',
    score: 50,
    correctAnswers: 1,
    totalQuestions: 2,
    completedAt: new Date(),
  };
  const row = (attempt: object, extra: object = {}) => ({
    attempt,
    quizTitle: 'Quiz',
    lessonId: 'l1',
    lessonTitle: 'Lesson',
    courseSlug: 'course',
    ...extra,
  });

  it('throws 404 when the attempt is missing or not the user’s', async () => {
    const { db } = fakeDb({ selects: [[]] });
    const service = new AttemptService(
      db as never,
      userClient() as never,
      entitlements,
    );
    await expect(service.review('u1', 'a1')).rejects.toMatchObject({
      error: { statusCode: 404 },
    });
  });

  it('refuses an unsubmitted attempt so the answer key cannot leak', async () => {
    const { db } = fakeDb({ selects: [[row({ ...done, completedAt: null })]] });
    const service = new AttemptService(
      db as never,
      userClient() as never,
      entitlements,
    );
    await expect(service.review('u1', 'a1')).rejects.toMatchObject({
      error: { statusCode: 400 },
    });
    expect(entitlements.assertCanReadLesson).not.toHaveBeenCalled();
  });

  it('throws 404 when the quiz no longer exists', async () => {
    const { db } = fakeDb({ selects: [[row(done, { lessonId: null })]] });
    const service = new AttemptService(
      db as never,
      userClient() as never,
      entitlements,
    );
    await expect(service.review('u1', 'a1')).rejects.toMatchObject({
      error: { statusCode: 404 },
    });
  });

  it('checks lesson access before revealing the review', async () => {
    const denied = {
      assertCanReadLesson: jest
        .fn()
        .mockRejectedValue({ error: { statusCode: 403 } }),
    } as unknown as CourseEntitlementService;
    const { db } = fakeDb({ selects: [[row(done)]] });
    const service = new AttemptService(
      db as never,
      userClient() as never,
      denied,
    );
    await expect(service.review('u1', 'a1')).rejects.toMatchObject({
      error: { statusCode: 403 },
    });
    expect(denied.assertCanReadLesson).toHaveBeenCalledWith({ id: 'l1' }, 'u1');
  });

  it('replays the stored answers in question order with the stored score', async () => {
    const questions = [numericQ('qq2', 7, 1, 1), numericQ('qq1', 3, 2, 0)];
    const answers = [
      {
        questionId: 'qq1',
        selectedOptionId: null,
        answerData: { value: '3' },
        isCorrect: true,
        pointsAwarded: 2,
        requiresReview: false,
      },
      {
        questionId: 'qq2',
        selectedOptionId: null,
        answerData: { value: '9' },
        isCorrect: false,
        pointsAwarded: 0,
        requiresReview: false,
      },
    ];
    // Query order: attempt row → questions → options (none for numeric) → answers.
    const { db } = fakeDb({ selects: [[row(done)], questions, [], answers] });
    const service = new AttemptService(
      db as never,
      userClient() as never,
      entitlements,
    );

    const res = await service.review('u1', 'a1');

    expect(res.score).toBe(50);
    expect(res.passed).toBe(false);
    expect(res.correctAnswers).toBe(1);
    expect(res.total).toBe(2);
    expect(res.earnedPoints).toBe(2);
    expect(res.totalPoints).toBe(3);
    expect(res.attempt).toMatchObject({
      quizTitle: 'Quiz',
      courseSlug: 'course',
      lessonId: 'l1',
    });
    expect(res.review.map((r) => r.questionId)).toEqual(['qq1', 'qq2']);
    expect(res.review[0]).toMatchObject({
      isCorrect: true,
      yourAnswer: { answerData: { value: '3' } },
    });
    expect(res.review[1]).toMatchObject({
      isCorrect: false,
      correctAnswer: { value: 7 },
    });
  });

  it('shows an unanswered question as not answered', async () => {
    const { db } = fakeDb({
      selects: [[row(done)], [numericQ('qq1', 3)], [], []],
    });
    const service = new AttemptService(
      db as never,
      userClient() as never,
      entitlements,
    );
    const res = await service.review('u1', 'a1');
    expect(res.review[0]).toMatchObject({ yourAnswer: null, isCorrect: false });
  });
});
