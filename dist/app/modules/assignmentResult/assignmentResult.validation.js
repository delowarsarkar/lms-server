"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssignmentResultValidation = void 0;
const zod_1 = require("zod");
const assignmentResultSchema = zod_1.z.object({
    body: zod_1.z.object({
        studentId: zod_1.z.string({
            required_error: 'Student ID is required',
        }),
        courseId: zod_1.z.string({
            required_error: 'Course ID is required',
        }),
        assignmentId: zod_1.z.string({
            required_error: 'Assignment ID is required',
        }),
        result: zod_1.z.number({
            required_error: 'Result is required',
        }),
        totalNumb: zod_1.z.number({
            required_error: 'Total quiz is required',
        }),
    }),
});
const updateAssignmentResultSchema = zod_1.z.object({
    body: zod_1.z.object({
        studentId: zod_1.z.string().optional(),
        courseId: zod_1.z.string().optional(),
        assignmentId: zod_1.z.string().optional(),
        result: zod_1.z.number().optional(),
        totalQuiz: zod_1.z.number().optional(),
    }),
});
exports.AssignmentResultValidation = {
    assignmentResultSchema,
    updateAssignmentResultSchema,
};
