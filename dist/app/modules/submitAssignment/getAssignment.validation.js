"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetAssignmentValidation = void 0;
const zod_1 = require("zod");
const getAssignmentZodValidation = zod_1.z.object({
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
        description: zod_1.z.string({
            required_error: 'Description is required',
        }),
    }),
});
const updateGetAssignmentZodValidation = zod_1.z.object({
    body: zod_1.z.object({
        studentId: zod_1.z.string().optional(),
        courseId: zod_1.z.string().optional(),
        assignmentId: zod_1.z.string().optional(),
        description: zod_1.z.string().optional(),
    }),
});
exports.GetAssignmentValidation = {
    getAssignmentZodValidation,
    updateGetAssignmentZodValidation
};
