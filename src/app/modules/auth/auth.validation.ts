import { z } from 'zod';

const createUserZodSchema = z.object({
  body: z.object({
    name: z.string({
      required_error: 'Name is required.',
    }),
    email: z.string({
      required_error: 'Email is required.',
    }),
    password: z.string({ required_error: 'Password is required' }),
  }),
});

const loginUserZodSchema = z.object({
  body: z.object({
    email: z.string({
      required_error: 'Email is required.',
    }),
    password: z.string({
      required_error: 'Password is required.',
    }),
  }),
});

const providerSignupZodSchema = z.object({
  body: z.object({
    name: z.string({
      required_error: 'Name is required.',
    }),
    email: z.string({
      required_error: 'Email is required.',
    }),
    emailVerified: z.boolean({
      required_error: 'Email Verfied is required.',
    }),
    profileImg: z.string({
      required_error: 'Profile Image is required.',
    }),
  }),
});

export const AuthValidation = {
  createUserZodSchema,
  loginUserZodSchema,
  providerSignupZodSchema,
};
