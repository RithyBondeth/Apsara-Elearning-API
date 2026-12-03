// Seeds reference data + demo content for local development.
// Idempotent: reference data is upserted, demo rows are cleared and re-inserted.
// Run with: npm run seed
//
// Data lives in two places:
// - scripts/content/ — real data: the catalog (grade levels, subjects, every
//   authored Grade 12 course), subscription plans and badges.
// - scripts/demo/    — local-only data: demo accounts, placeholder courses and
//   demo reviews.
import 'dotenv/config';
import postgres from 'postgres';
import bcrypt from 'bcrypt';
import { randomBytes } from 'node:crypto';
import { BADGES } from './content/badges.mjs';
import {
  GRADE_12_CURRICULA,
  PROGRAMMING_CATEGORIES,
  SUBJECTS,
  UNIVERSITY,
} from './content/catalog.mjs';
import { SUBSCRIPTION_PLANS } from './content/plans.mjs';
import { CATALOG_DEMO_COURSES, INTRO_TO_JAVASCRIPT } from './demo/courses.mjs';
import { DEMO_REVIEWS } from './demo/reviews.mjs';
import { ADMIN, DEMO_EMAIL_DOMAIN, STUDENT } from './demo/users.mjs';
import {
  createFullCourse,
  seedGradeLevels,
  seedSubjects,
} from './lib/course-content.mjs';
import { seedSubscriptionPlans } from './lib/seed-subscription-plans.mjs';

// This script deletes and re-creates demo users, courses and reviews. It must
// never touch a production database — demo reviews on a live site would be
// fake testimonials shown to real visitors.
if (process.env.NODE_ENV === 'production') {
  console.error('Refusing to seed: NODE_ENV=production. This script is for local development only.');
  process.exit(1);
}

const sql = postgres(process.env.DATABASE_URL);
const saltRounds = parseInt(process.env.BCRYPT_SALT ?? '10', 10);

const BADGE_NAMES = BADGES.map(([name]) => name);

// Slugs of every course this script owns — cleared and re-created each run.
const DEMO_COURSE_SLUGS = [
  INTRO_TO_JAVASCRIPT.slug,
  ...GRADE_12_CURRICULA.map((course) => course.slug),
  ...CATALOG_DEMO_COURSES.map((course) => course.slug),
];

async function clearDemo() {
  // Courses cascade to modules → lessons → quizzes/questions/options and
  // challenges/test-cases. Delete those roots, then standalone rows.
  await sql`DELETE FROM courses WHERE slug = ANY(${DEMO_COURSE_SLUGS})`;
  await sql`DELETE FROM badges WHERE name = ANY(${BADGE_NAMES})`;
  await sql`DELETE FROM users WHERE email IN (${ADMIN.email}, ${STUDENT.email})`;
  // Cascades to their enrollments and ratings.
  await sql`DELETE FROM users WHERE email LIKE ${'%@' + DEMO_EMAIL_DOMAIN}`;
}

async function seedProgrammingCategories() {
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

async function seedUniversity() {
  const { faculty: f, major: m } = UNIVERSITY;
  const [faculty] = await sql`
    INSERT INTO faculties (name, name_km, slug, description, icon)
    VALUES (${f.name}, ${f.nameKm}, ${f.slug}, ${f.description}, ${f.icon})
    ON CONFLICT (slug) DO UPDATE
      SET name = EXCLUDED.name, name_km = EXCLUDED.name_km, updated_at = now()
    RETURNING id`;
  const [major] = await sql`
    INSERT INTO majors (faculty_id, name, name_km, slug, description)
    VALUES (${faculty.id}, ${m.name}, ${m.nameKm}, ${m.slug}, ${m.description})
    ON CONFLICT (slug) DO UPDATE
      SET name = EXCLUDED.name, faculty_id = EXCLUDED.faculty_id, updated_at = now()
    RETURNING id`;
  return { facultyId: faculty.id, majorId: major.id };
}

/** Intro to JavaScript: one module whose lessons may carry a quiz (any
 *  question type) or a coding challenge. */
async function createIntroCourse(course, { subjectId, gradeLevelId }) {
  const [courseRow] = await sql`
    INSERT INTO courses (program_type, subject_id, grade_level_id, title, title_km, slug,
                         description, difficulty, estimated_hours, published)
    VALUES (${course.programType}, ${subjectId}, ${gradeLevelId},
            ${course.title}, ${course.titleKm}, ${course.slug},
            ${course.description}, ${course.difficulty}, ${course.estimatedHours}, true)
    RETURNING id`;

  const [moduleRow] = await sql`
    INSERT INTO modules (course_id, title, description, "order")
    VALUES (${courseRow.id}, ${course.module.title}, ${course.module.description}, 0)
    RETURNING id`;

  let lessonOrder = 0;
  for (const lesson of course.lessons) {
    const [lessonRow] = await sql`
      INSERT INTO lessons (module_id, title, slug, type, content, "order", estimated_minutes)
      VALUES (${moduleRow.id}, ${lesson.title}, ${lesson.slug}, 'article',
              ${lesson.content}, ${lessonOrder}, ${lesson.minutes})
      RETURNING id`;
    lessonOrder++;

    if (lesson.quiz) {
      const [quizRow] = await sql`
        INSERT INTO quizzes (lesson_id, title, description, xp_reward)
        VALUES (${lessonRow.id}, ${lesson.quiz.title}, ${lesson.quiz.description},
                ${lesson.quiz.xpReward})
        RETURNING id`;
      let questionOrder = 0;
      for (const q of lesson.quiz.questions) {
        const [questionRow] = await sql`
          INSERT INTO quiz_questions (quiz_id, type, question, correct_answer,
                                      explanation, points, "order")
          VALUES (${quizRow.id}, ${q.type}, ${q.question},
                  ${q.correctAnswer ? sql.json(q.correctAnswer) : null},
                  ${q.explanation}, ${q.points}, ${questionOrder})
          RETURNING id`;
        questionOrder++;
        for (const [answer, isCorrect] of q.options ?? []) {
          await sql`
            INSERT INTO quiz_options (question_id, answer, is_correct)
            VALUES (${questionRow.id}, ${answer}, ${isCorrect})`;
        }
      }
    }

    if (lesson.challenge) {
      const c = lesson.challenge;
      const [challengeRow] = await sql`
        INSERT INTO coding_challenges (lesson_id, title, description, starter_code,
                                       solution_code, xp_reward)
        VALUES (${lessonRow.id}, ${c.title}, ${c.description}, ${c.starterCode},
                ${c.solutionCode}, ${c.xpReward})
        RETURNING id`;
      let caseOrder = 0;
      for (const t of c.testCases) {
        await sql`
          INSERT INTO challenge_test_cases (challenge_id, input, expected_output,
                                            is_hidden, "order")
          VALUES (${challengeRow.id}, ${t.input}, ${t.expectedOutput},
                  ${t.isHidden}, ${caseOrder})`;
        caseOrder++;
      }
    }
  }
}

/** A placeholder course: one module (its description repeats the title) and
 *  its lessons. */
async function createCourseWithLessons(
  course,
  { subjectId, gradeLevelId, categoryId },
) {
  const [courseRow] = await sql`
    INSERT INTO courses (program_type, subject_id, grade_level_id, category_id,
                         title, title_km, slug, description, difficulty,
                         estimated_hours, published)
    VALUES (${course.programType}, ${subjectId ?? null}, ${gradeLevelId ?? null},
            ${categoryId ?? null}, ${course.title}, ${course.titleKm}, ${course.slug},
            ${course.description}, ${course.difficulty}, ${course.estimatedHours}, true)
    RETURNING id`;

  const [mod] = await sql`
    INSERT INTO modules (course_id, title, description, "order")
    VALUES (${courseRow.id}, ${course.moduleTitle}, ${course.moduleTitle}, 0)
    RETURNING id`;

  let order = 0;
  for (const lesson of course.lessons) {
    await sql`
      INSERT INTO lessons (module_id, title, slug, type, content, "order", estimated_minutes)
      VALUES (${mod.id}, ${lesson.title}, ${lesson.slug}, 'article',
              ${lesson.content}, ${order}, ${lesson.minutes})`;
    order++;
  }
}

const describeCounts = (c) =>
  `${c.modules} modules / ${c.lessons} lessons / ${c.quizzes} quizzes / ${c.questions} questions`;

async function seed() {
  console.log('Seeding reference data…');
  const gradeIds = await seedGradeLevels(sql);
  const subjectIds = await seedSubjects(sql);
  const categoryIds = await seedProgrammingCategories();
  await seedUniversity();
  await seedSubscriptionPlans(sql, SUBSCRIPTION_PLANS);
  console.log(
    `  ${Object.keys(gradeIds).length} grade levels, ${Object.keys(subjectIds).length} subjects, ` +
      `${Object.keys(categoryIds).length} programming categories, 1 faculty + 1 major, ` +
      `${SUBSCRIPTION_PLANS.length} subscription plans.`,
  );

  console.log('Clearing previous demo data…');
  await clearDemo();

  console.log('Creating users…');
  const adminHash = await bcrypt.hash(ADMIN.password, saltRounds);
  const studentHash = await bcrypt.hash(STUDENT.password, saltRounds);
  await sql`INSERT INTO users (email, password, first_name, last_name, is_email_verified, is_admin)
            VALUES (${ADMIN.email}, ${adminHash}, 'Admin', 'User', true, true)`;
  await sql`INSERT INTO users (email, password, first_name, last_name, is_email_verified, is_admin)
            VALUES (${STUDENT.email}, ${studentHash}, 'Demo', 'Student', true, false)`;

  console.log(`Creating "${INTRO_TO_JAVASCRIPT.title}" (quiz + coding challenge)…`);
  await createIntroCourse(INTRO_TO_JAVASCRIPT, {
    subjectId: subjectIds[INTRO_TO_JAVASCRIPT.subjectSlug],
    gradeLevelId: gradeIds[INTRO_TO_JAVASCRIPT.grade],
  });

  // The authored Grade 12 courses (scripts/content/catalog.mjs). Maths ships
  // as two courses mirroring the MoEYS two-book structure: Basic (មូលដ្ឋាន)
  // and Advanced (កម្រិតខ្ពស់) share the Mathematics subject / Grade 12 but
  // have distinct slugs.
  const grade12Counts = [];
  for (const curriculum of GRADE_12_CURRICULA) {
    console.log(`Creating Grade 12 "${curriculum.title}" (${curriculum.slug})…`);
    const counts = await createFullCourse(sql, curriculum, {
      subjectId: subjectIds[curriculum.subjectSlug],
      gradeLevelId: gradeIds[curriculum.grade],
    });
    grade12Counts.push([curriculum, counts]);
    console.log(`  ${describeCounts(counts)}.`);
  }

  console.log('Creating catalog demo courses (k12 + programming)…');
  for (const course of CATALOG_DEMO_COURSES) {
    await createCourseWithLessons(course, {
      subjectId: subjectIds[course.subjectSlug],
      gradeLevelId: gradeIds[course.grade],
      categoryId: categoryIds[course.categorySlug],
    });
  }

  console.log('Creating badges…');
  for (const [name, description, icon, xpRequired] of BADGES) {
    await sql`INSERT INTO badges (name, description, icon, xp_required)
              VALUES (${name}, ${description}, ${icon}, ${xpRequired})`;
  }

  console.log('Creating demo reviewers and reviews (dev only)…');
  for (const [first, last, avatar, slug, stars, review, featured] of DEMO_REVIEWS) {
    const email = `${first}.${last}@${DEMO_EMAIL_DOMAIN}`.toLowerCase();
    // Random password: demo reviewers exist to be displayed, not logged into.
    const hash = await bcrypt.hash(randomBytes(24).toString('hex'), saltRounds);
    const [reviewer] = await sql`
      INSERT INTO users (email, password, first_name, last_name, avatar, is_email_verified, is_admin)
      VALUES (${email}, ${hash}, ${first}, ${last}, ${avatar}, true, false)
      RETURNING id`;
    const [course] = await sql`SELECT id FROM courses WHERE slug = ${slug}`;
    await sql`INSERT INTO enrollments (user_id, course_id) VALUES (${reviewer.id}, ${course.id})`;
    await sql`INSERT INTO course_ratings (user_id, course_id, rating, review, featured)
              VALUES (${reviewer.id}, ${course.id}, ${stars}, ${review}, ${featured})`;
  }

  console.log('\n✓ Seed complete.');
  console.log(`  Admin:   ${ADMIN.email} / ${ADMIN.password}`);
  console.log(`  Student: ${STUDENT.email} / ${STUDENT.password}`);
  console.log(
    `  Reviews: ${DEMO_REVIEWS.length} demo ratings (${DEMO_REVIEWS.filter((r) => r[6]).length} featured) ` +
      `from @${DEMO_EMAIL_DOMAIN} accounts — dev only, hidden from the public endpoint in production.`,
  );
  console.log(
    `  Plans (${SUBSCRIPTION_PLANS.length}): ${SUBSCRIPTION_PLANS.map((p) => `${p.slug} $${p.price}`).join(', ')}.`,
  );
  console.log(
    `           Set STRIPE_MONTHLY_PRICE_ID / STRIPE_YEARLY_PRICE_ID to enable checkout.`,
  );
  console.log(
    `  Reference: Grades 1–12, ${SUBJECTS.length} subjects, ${PROGRAMMING_CATEGORIES.length} programming categories, ` +
      `${UNIVERSITY.faculty.name} → ${UNIVERSITY.major.name}.`,
  );
  console.log(`  Courses (${DEMO_COURSE_SLUGS.length}):`);
  console.log(
    `    "${INTRO_TO_JAVASCRIPT.title}" — K–12, Grade ${INTRO_TO_JAVASCRIPT.grade}, quiz (multiple-choice + numeric) and a coding challenge.`,
  );
  for (const [curriculum, counts] of grade12Counts) {
    console.log(`    "${curriculum.title}" — K–12, Grade 12: ${describeCounts(counts)}.`);
  }
  for (const course of CATALOG_DEMO_COURSES) {
    console.log(
      `    "${course.title}" — ${course.programType === 'k12' ? `K–12, Grade ${course.grade}` : `programming, ${course.categorySlug}`} (placeholder lessons).`,
    );
  }
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('Seed failed:', err.message);
    process.exit(1);
  });
