import { z } from 'zod';

const homeBannerValidationSchema = z.object({
  body: z.object({
    bannerTitle: z.string({
      required_error: 'Banner title is required',
    }),
    bannerVideo: z.string({
      required_error: 'Banner video is required',
    }),
    description: z.string({
      required_error: 'Description is required',
    }),
  }),
});

export const HomeBannerValidation = {
  homeBannerValidationSchema,
};
