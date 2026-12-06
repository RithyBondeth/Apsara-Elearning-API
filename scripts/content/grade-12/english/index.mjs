// Grade 12 English — ភាសាអង់គ្លេស ថ្នាក់ទី១២ (explanations in Khmer, practice in English).
//
// Follows the official MoEYS textbook «English for Cambodia, Book Six» (2016 edition),
// twenty chapters:
//    1 Applying for a Job        6 Journey to the Moon       11 Living Abroad          16 Living in Cambodia
//    2 Buddhism                  7 Funerals                  12 Cambodian History      17 Education in Cambodia
//    3 A Detective Story         8 After the Nightmare       13 Living in London       18 Poverty
//    4 Health Hazards            9 Fire                      14 Human Rights           19 Our National Museum
//    5 Natural Disasters        10 Writing Official Letters  15 The Monarchy           20 AIDS Education
//
// Each chapter is one module and each textbook unit is one lesson: objectives, a
// vocabulary table, an original reading or dialogue on the unit's topic, the unit's
// grammar point with patterns, examples and common mistakes, diagrams (web
// public/content/english-grade-12/*.svg), practice with model answers and a
// ten-question quiz. Reading texts and dialogues are written for this course; the
// textbook's own passages are not reproduced.
//
// The only complete online copy of the textbook (eLibrary of Cambodia) ends after
// Chapter 12, Unit 2. Chapter 12 Unit 3 and Chapters 13–20 are therefore original
// lessons written from the chapter titles in the textbook's contents page (two lessons
// per chapter); their `source` line says so. Lesson slugs are prefixed `eng-`.
import { CHAPTER_01 } from './ch01/index.mjs';
import { CHAPTER_02 } from './ch02/index.mjs';
import { CHAPTER_03 } from './ch03/index.mjs';
import { CHAPTER_04 } from './ch04/index.mjs';
import { CHAPTER_05 } from './ch05/index.mjs';
import { CHAPTER_06 } from './ch06/index.mjs';
import { CHAPTER_07 } from './ch07/index.mjs';
import { CHAPTER_08 } from './ch08/index.mjs';
import { CHAPTER_09 } from './ch09/index.mjs';
import { CHAPTER_10 } from './ch10/index.mjs';
import { CHAPTER_11 } from './ch11/index.mjs';
import { CHAPTER_12 } from './ch12/index.mjs';
import { CHAPTER_13 } from './ch13/index.mjs';
import { CHAPTER_14 } from './ch14/index.mjs';
import { CHAPTER_15 } from './ch15/index.mjs';
import { CHAPTER_16 } from './ch16/index.mjs';
import { CHAPTER_17 } from './ch17/index.mjs';
import { CHAPTER_18 } from './ch18/index.mjs';
import { CHAPTER_19 } from './ch19/index.mjs';
import { CHAPTER_20 } from './ch20/index.mjs';

export const ENGLISH_GRADE_12 = {
  slug: 'english',
  programType: 'k12',
  subjectSlug: 'english',
  grade: 12,
  title: 'ភាសាអង់គ្លេស ថ្នាក់ទី១២',
  description:
    'វគ្គភាសាអង់គ្លេសថ្នាក់ទី១២ តាមសៀវភៅសិក្សាគោល English for Cambodia, Book Six របស់ក្រសួងអប់រំ យុវជន និងកីឡា ទាំង ២០ ជំពូក ចាប់ពី Applying for a Job ដល់ AIDS Education។ មេរៀននីមួយៗមានពាក្យថ្មី អត្ថបទអាន ឬកិច្ចសន្ទនា ការពន្យល់វេយ្យាករណ៍ជាភាសាខ្មែរ ដ្យាក្រាម លំហាត់មានចម្លើយគំរូ និងតេស្ត ដើម្បីត្រៀមប្រឡងសញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ។ ជំពូក ១២ មេរៀនទី៣ និងជំពូក ១៣–២០ ជាមេរៀនដែលសរសេរថ្មីតាមចំណងជើងជំពូកក្នុងសៀវភៅ។',
  difficulty: 'advanced',
  estimatedHours: 70,
  modules: [
    CHAPTER_01,
    CHAPTER_02,
    CHAPTER_03,
    CHAPTER_04,
    CHAPTER_05,
    CHAPTER_06,
    CHAPTER_07,
    CHAPTER_08,
    CHAPTER_09,
    CHAPTER_10,
    CHAPTER_11,
    CHAPTER_12,
    CHAPTER_13,
    CHAPTER_14,
    CHAPTER_15,
    CHAPTER_16,
    CHAPTER_17,
    CHAPTER_18,
    CHAPTER_19,
    CHAPTER_20,
  ],
};
