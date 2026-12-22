// Database writers shared by the dev seed (scripts/seed.mjs) and the
// production import (scripts/seed-content.mjs): the K–12 reference data the
// courses are placed on, and the writer for a full authored course. The data
// itself lives in scripts/content/ (catalog.mjs lists every course).
import {
  KHMER_NUMERALS,
  PROGRAMMING_CATEGORIES,
  SUBJECTS,
} from '../content/catalog.mjs';

// Cambodia's K–12 structure: primary 1–6, lower secondary 7–9, upper secondary 10–12.
const stageFor = (grade) =>
  grade <= 6 ? 'primary' : grade <= 9 ? 'lower_secondary' : 'upper_secondary';

export async function seedGradeLevels(sql) {
  const ids = {};
  for (let grade = 1; grade <= 12; grade++) {
    const [row] = await sql`
      INSERT INTO grade_levels (stage, grade, name, name_km, "order")
      VALUES (${stageFor(grade)}, ${grade}, ${'Grade ' + grade},
              ${'ថ្នាក់ទី' + KHMER_NUMERALS[grade - 1]}, ${grade})
      ON CONFLICT (grade) DO UPDATE
        SET stage = EXCLUDED.stage, name = EXCLUDED.name,
            name_km = EXCLUDED.name_km, "order" = EXCLUDED."order",
            updated_at = now()
      RETURNING id`;
    ids[grade] = row.id;
  }
  return ids;
}

export async function seedSubjects(sql) {
  const ids = {};
  for (const [name, nameKm, slug, icon] of SUBJECTS) {
    const [row] = await sql`
      INSERT INTO subjects (name, name_km, slug, icon)
      VALUES (${name}, ${nameKm}, ${slug}, ${icon})
      ON CONFLICT (slug) DO UPDATE
        SET name = EXCLUDED.name, name_km = EXCLUDED.name_km,
            icon = EXCLUDED.icon, updated_at = now()
      RETURNING id`;
    ids[slug] = row.id;
  }
  return ids;
}

export async function seedProgrammingCategories(sql) {
  const ids = {};
  for (const [name, nameKm, slug, icon] of PROGRAMMING_CATEGORIES) {
    const [row] = await sql`
      INSERT INTO programming_categories (name, name_km, slug, icon)
      VALUES (${name}, ${nameKm}, ${slug}, ${icon})
      ON CONFLICT (slug) DO UPDATE
        SET name = EXCLUDED.name, name_km = EXCLUDED.name_km,
            icon = EXCLUDED.icon, updated_at = now()
      RETURNING id`;
    ids[slug] = row.id;
  }
  return ids;
}

/** A full authored course: many modules, each with lessons, each lesson
 *  optionally carrying a quiz. Takes a curriculum object from AUTHORED_CURRICULA.
 *  Returns counts so the summary can report what actually landed.
 *
 *  `sql` may be a transaction (`sql.begin`), so a course lands whole or not
 *  at all. `published: false` imports it as a draft for review. */
export async function createFullCourse(
  sql,
  curriculum,
  { subjectId, gradeLevelId, categoryId, published = true },
) {
  const [course] = await sql`
    INSERT INTO courses (program_type, subject_id, grade_level_id, category_id,
                         title, title_km, slug, description, description_km,
                         difficulty, estimated_hours, published)
    VALUES (${curriculum.programType}, ${subjectId ?? null}, ${gradeLevelId ?? null},
            ${categoryId ?? null}, ${curriculum.title}, ${curriculum.title}, ${curriculum.slug},
            ${curriculum.description}, ${curriculum.description},
            ${curriculum.difficulty}, ${curriculum.estimatedHours}, ${published})
    RETURNING id`;

  const counts = { modules: 0, lessons: 0, quizzes: 0, questions: 0 };

  let moduleOrder = 0;
  for (const mod of curriculum.modules) {
    const [moduleRow] = await sql`
      INSERT INTO modules (course_id, title, description, "order")
      VALUES (${course.id}, ${mod.title}, ${mod.description ?? null}, ${moduleOrder})
      RETURNING id`;
    counts.modules++;
    moduleOrder++;

    let lessonOrder = 0;
    for (const lesson of mod.lessons) {
      const [lessonRow] = await sql`
        INSERT INTO lessons (module_id, title, slug, type, content, "order", estimated_minutes)
        VALUES (${moduleRow.id}, ${lesson.title}, ${lesson.slug}, 'article',
                ${lesson.content}, ${lessonOrder}, ${lesson.minutes})
        RETURNING id`;
      counts.lessons++;
      lessonOrder++;

      if (!lesson.quiz) continue;

      const [quizRow] = await sql`
        INSERT INTO quizzes (lesson_id, title, description, xp_reward)
        VALUES (${lessonRow.id}, ${lesson.quiz.title},
                ${lesson.quiz.description ?? null}, ${lesson.quiz.xpReward ?? 25})
        RETURNING id`;
      counts.quizzes++;

      const questions = lesson.quiz.questions;

      let questionOrder = 0;
      for (const q of questions) {
        // sql.json sends the object as JSON once. JSON.stringify + ::jsonb would
        // store a JSON *string*, which the graders can't read.
        const [questionRow] = await sql`
          INSERT INTO quiz_questions (quiz_id, type, question, correct_answer,
                                      explanation, points, "order")
          VALUES (${quizRow.id}, ${q.type}, ${q.question},
                  ${q.correctAnswer ? sql.json(q.correctAnswer) : null},
                  ${q.explanation ?? null}, ${q.points ?? 1}, ${questionOrder})
          RETURNING id`;
        counts.questions++;
        questionOrder++;

        // multiple_choice keeps its answer key on quiz_options, not correct_answer.
        for (const [answer, isCorrect] of q.options ?? []) {
          await sql`
            INSERT INTO quiz_options (question_id, answer, is_correct)
            VALUES (${questionRow.id}, ${answer}, ${isCorrect})`;
        }
      }
    }
  }

  return counts;
}
