"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HomeBannerValidation = void 0;
const zod_1 = require("zod");
const homeBannerValidationSchema = zod_1.z.object({
    body: zod_1.z.object({
        bannerTitle: zod_1.z.string({
            required_error: 'Banner title is required',
        }),
        bannerVideo: zod_1.z.string({
            required_error: 'Banner video is required',
        }),
        description: zod_1.z.string({
            required_error: 'Description is required',
        }),
    }),
});
exports.HomeBannerValidation = {
    homeBannerValidationSchema,
};
