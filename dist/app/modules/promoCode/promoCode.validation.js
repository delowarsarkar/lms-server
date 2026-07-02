"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PromoCodeValidation = void 0;
const zod_1 = require("zod");
const addPromoCodeZodSchema = zod_1.z.object({
    body: zod_1.z.object({
        courseId: zod_1.z.string({
            required_error: 'Course Id is required',
        }),
        promoCode: zod_1.z.string({
            required_error: 'Promo Code is required',
        }),
        discount: zod_1.z.number({
            required_error: 'Discount is required',
        }),
        image: zod_1.z.string({
            required_error: 'Image is required',
        }),
    }),
});
exports.PromoCodeValidation = {
    addPromoCodeZodSchema
};
