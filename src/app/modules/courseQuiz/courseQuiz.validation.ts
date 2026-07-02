import { z } from 'zod';


const quizOptionSchema = z.object({
  option1: z.string({
    required_error: 'Option 1 is required.',
  }),
  option2: z.string({
    required_error: 'Option 2 is required.',
  }),
  option3: z.string({
    required_error: 'Option 3 is required.',
  }),
  option4: z.string({
    required_error: 'Option 4 is required.',
  }),
});

const quizSchema = z.object({
  question: z.string({
    required_error: 'Question is required.',
  }),
  options: quizOptionSchema,
  correctAns: z.string({
    required_error: 'Correct Answer is required.',
  }),
});

// Define the quizzes schema
const quizzesSchema = z.object({
  body: z.object({
    courseId: z.string({
      required_error: 'Course ID is required.',
    }),
    quizzes: z.array(quizSchema),
  }),
});

const updateQuizSchema = z.object({
  body: z.object({
    question: z.string().optional(),

    options: z
      .object({
        option1: z.string().optional(),
        option2: z.string().optional(),
        option3: z.string().optional(),
        option4: z.string().optional(),
      })
      .optional(),

    correctAns: z.string().optional(),
  }),
});

export const QuizValidation = {
  quizzesSchema,
  updateQuizSchema,
};
