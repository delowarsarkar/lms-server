"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CourseValidation = void 0;
const zod_1 = require("zod");
const filesSchema = zod_1.z.object({
    title: zod_1.z.string({
        required_error: 'Title is required.',
    }),
    vurl: zod_1.z.string({
        required_error: 'Video URL is required.',
    }),
});
const addCourseSchema = zod_1.z.object({
    body: zod_1.z.object({
        title: zod_1.z.string({
            required_error: 'Title is required.',
        }),
        price: zod_1.z.number({
            required_error: 'Price is required.',
        }),
        thumbnail: zod_1.z.string({
            required_error: 'Thumbnail is required.',
        }),
        totalEnrolled: zod_1.z.number().optional(),
        totalLessons: zod_1.z.number({
            required_error: 'Total Lessons is required.',
        }),
        duration: zod_1.z.string({
            required_error: 'Duration is required.',
        }),
        introvdo: zod_1.z.string({
            required_error: 'Introduction Video is required.',
        }),
        level: zod_1.z.enum(['Beginner', 'Intermediate', 'Expert'], {
            required_error: 'Invalid level. Please select from: Beginner, Intermediate, Expert',
        }),
        badge: zod_1.z.enum(['Normal', 'Popular', 'Top'], {
            required_error: 'Invalid badge. Please select from: Normal, Popular, Top',
        }),
        discountPrice: zod_1.z.number().optional(),
        language: zod_1.z.enum(['Bengali', 'English', 'Hindi'], {
            required_error: 'Invalid language. Please select from: Bengali, English, Hindi',
        }),
        accessibility: zod_1.z.string({
            required_error: 'Accessibility is required.',
        }),
        rating: zod_1.z
            .object({
            total_rating: zod_1.z.number({
                required_error: 'Total Rating is required.',
            }),
            total_people: zod_1.z.number({
                required_error: 'Total People is required.',
            }),
        })
            .optional(),
        details: zod_1.z.object({
            description: zod_1.z.string({
                required_error: 'Description is required.',
            }),
            certificate_details: zod_1.z.string().optional(),
            for_whom: zod_1.z.string().optional(),
        }),
        type: zod_1.z.string({
            required_error: 'Type is required.',
        }),
        instructor: zod_1.z.string({
            required_error: 'Instructor ID is required.',
        }),
        category: zod_1.z.string({
            required_error: 'Category is required.',
        }),
        files: zod_1.z.array(zod_1.z.object({
            title: zod_1.z.string({
                required_error: 'Title is required.',
            }),
            details: zod_1.z.array(filesSchema),
        })),
    }),
});
const updateCourseSchema = zod_1.z.object({
    body: zod_1.z.object({
        title: zod_1.z.string().optional(),
        price: zod_1.z.number().optional(),
        thumbnail: zod_1.z.string().optional(),
        totalEnrolled: zod_1.z.number().optional(),
        totalLessons: zod_1.z.number().optional(),
        duration: zod_1.z.string().optional(),
        introvdo: zod_1.z.string().optional(),
        level: zod_1.z.enum(['Beginner', 'Intermediate', 'Expert']).optional(),
        badge: zod_1.z.enum(['Normal', 'Popular', 'Top']).optional(),
        language: zod_1.z.enum(['Bengali', 'English', 'Hindi']).optional(),
        accessibility: zod_1.z.string().optional(),
        rating: zod_1.z
            .object({
            total_rating: zod_1.z.number().optional(),
            total_people: zod_1.z.number().optional(),
        })
            .optional(),
        details: zod_1.z
            .object({
            description: zod_1.z.string(),
            certificate_details: zod_1.z.string().optional(),
            for_whom: zod_1.z.string().optional(),
        })
            .optional(),
        type: zod_1.z.string().optional(),
        instructor: zod_1.z.string().optional(),
        discountPrice: zod_1.z.number().optional(),
        category: zod_1.z.string().optional(),
        files: zod_1.z
            .array(zod_1.z
            .object({
            title: zod_1.z.string({
                required_error: 'Title is required.',
            }),
            details: zod_1.z.array(filesSchema),
        })
            .optional())
            .optional(),
    }),
});
const addLessonSchema = zod_1.z.object({
    body: zod_1.z.object({
        title: zod_1.z.string({
            required_error: 'Title is required',
        }),
        video: zod_1.z.string({
            required_error: 'Video is required',
        }),
    }),
});
exports.CourseValidation = {
    addCourseSchema,
    updateCourseSchema,
    addLessonSchema,
};
