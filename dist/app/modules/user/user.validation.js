"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserValidation = void 0;
const zod_1 = require("zod");
const changeRole = zod_1.z.object({
    body: zod_1.z.object({
        role: zod_1.z.enum(['user', 'instructor']),
    }),
});
const updateUser = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().optional(),
        // email: z.string().optional(),
        password: zod_1.z.string().optional(),
        phoneNumber: zod_1.z.string().optional(),
        profileImg: zod_1.z.string().optional(),
        address: zod_1.z.string().optional(),
        skill: zod_1.z.string().optional(),
        gender: zod_1.z.string().optional(),
        age: zod_1.z.string().optional(),
        bio: zod_1.z.string().optional(),
        socialAcc: zod_1.z
            .object({
            facebook: zod_1.z.string().optional(),
            linkedIn: zod_1.z.string().optional(),
            twitter: zod_1.z.string().optional(),
            website: zod_1.z.string().optional(),
        })
            .optional(),
    }),
});
const passwordReset = zod_1.z.object({
    body: zod_1.z.object({
        oldPassword: zod_1.z.string({
            required_error: 'Old password is required.',
        }),
        newPassword: zod_1.z.string({
            required_error: 'New password is required.',
        }).min(6, {
            message: 'Password must be at least 6 characters.',
        }),
    }),
});
exports.UserValidation = {
    changeRole,
    updateUser,
    passwordReset,
};
