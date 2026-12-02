// Answer-key helpers for the Grade 12 Khmer Literature course.
// Shapes must match apps/assessment-service graders (same as the other
// curricula in scripts/content/).
//
// fill_blank is graded by exact match after trimming and collapsing spaces,
// so accepted answers stay short and list the common spellings.

export const mc = (question, options, explanation, points = 1) => ({
  type: 'multiple_choice',
  question,
  options, // [answer, isCorrect][]
  explanation,
  points,
});

export const trueFalse = (question, value, explanation, points = 1) => ({
  type: 'true_false',
  question,
  correctAnswer: { value },
  explanation,
  points,
});

export const fillBlank = (question, accepted, explanation, points = 2) => ({
  type: 'fill_blank',
  question,
  correctAnswer: { accepted },
  explanation,
  points,
});

export const quiz = (title, questions, xpReward = 30) => ({
  title,
  description: 'តេស្តពិនិត្យការយល់ដឹងបន្ទាប់ពីអានមេរៀនចប់។',
  xpReward,
  questions,
});
