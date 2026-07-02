import { z } from 'zod';

const changeRole = z.object({
  body: z.object({
    role: z.enum(['user', 'instructor']),
  }),
});

const updateUser = z.object({
  body: z.object({
    name: z.string().optional(),
    // email: z.string().optional(),
    password: z.string().optional(),
    phoneNumber: z.string().optional(),
    profileImg: z.string().optional(),
    address: z.string().optional(),
    skill: z.string().optional(),
    gender: z.string().optional(),
    age: z.string().optional(),
    bio: z.string().optional(),
    socialAcc: z
      .object({
        facebook: z.string().optional(),
        linkedIn: z.string().optional(),
        twitter: z.string().optional(),
        website: z.string().optional(),
      })
      .optional(),
  }),
});

const passwordReset = z.object({
  body: z.object({
    oldPassword: z.string({
      required_error: 'Old password is required.',
    }),
    newPassword: z.string({
      required_error: 'New password is required.',
    }).min(6, {
      message: 'Password must be at least 6 characters.',
    }),
  }),
});

export const UserValidation = {
  changeRole,
  updateUser,
  passwordReset,
};
