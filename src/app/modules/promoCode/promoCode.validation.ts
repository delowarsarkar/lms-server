import { z } from 'zod';

const addPromoCodeZodSchema = z.object({
  body: z.object({
    courseId: z.string({
        required_error: 'Course Id is required',
    }),
    promoCode: z.string({
        required_error: 'Promo Code is required',
    }),
    discount: z.number({
        required_error: 'Discount is required',
    }),
    image: z.string({
        required_error: 'Image is required',
    }),
  }),
});


export const PromoCodeValidation = {
    addPromoCodeZodSchema
}
