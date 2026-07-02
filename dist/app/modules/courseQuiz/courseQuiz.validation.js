"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuizValidation = void 0;
const zod_1 = require("zod");
const quizOptionSchema = zod_1.z.object({
    option1: zod_1.z.string({
        required_error: 'Option 1 is required.',
    }),
    option2: zod_1.z.string({
        required_error: 'Option 2 is required.',
    }),
    option3: zod_1.z.string({
        required_error: 'Option 3 is required.',
    }),
    option4: zod_1.z.string({
        required_error: 'Option 4 is required.',
    }),
});
const quizSchema = zod_1.z.object({
    question: zod_1.z.string({
        required_error: 'Question is required.',
    }),
    options: quizOptionSchema,
    correctAns: zod_1.z.string({
        required_error: 'Correct Answer is required.',
    }),
});
// Define the quizzes schema
const quizzesSchema = zod_1.z.object({
    body: zod_1.z.object({
        courseId: zod_1.z.string({
            required_error: 'Course ID is required.',
        }),
        quizzes: zod_1.z.array(quizSchema),
    }),
});
const updateQuizSchema = zod_1.z.object({
    body: zod_1.z.object({
        question: zod_1.z.string().optional(),
        options: zod_1.z
            .object({
            option1: zod_1.z.string().optional(),
            option2: zod_1.z.string().optional(),
            option3: zod_1.z.string().optional(),
            option4: zod_1.z.string().optional(),
        })
            .optional(),
        correctAns: zod_1.z.string().optional(),
    }),
});
exports.QuizValidation = {
    quizzesSchema,
    updateQuizSchema,
};
