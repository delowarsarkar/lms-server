"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LiveCourseValidation = void 0;
const zod_1 = require("zod");
const FileDetails = zod_1.z.object({
    title: zod_1.z.string({
        required_error: 'Title is required',
    }),
    vurl: zod_1.z.string({
        required_error: 'Video URL is required',
    }),
});
const topicZod = zod_1.z.object({
    topic: zod_1.z.string({
        required_error: 'Topic name is required',
    }),
    details: zod_1.z.array(FileDetails).optional(),
});
const addLiveCourseValidation = zod_1.z.object({
    body: zod_1.z.object({
        title: zod_1.z.string({
            required_error: 'Title is required',
        }),
        batch: zod_1.z.string({
            required_error: 'Batch is required',
        }),
        thumbnail: zod_1.z.string({
            required_error: 'Thumbnail is required',
        }),
        instructor: zod_1.z.string({
            required_error: 'Instructor is required',
        }),
        estimatedMonths: zod_1.z.string({
            required_error: 'Estimated months are required',
        }),
        liveSupport: zod_1.z.string({
            required_error: 'Live support is required',
        }),
        estimateLiveClass: zod_1.z.string({
            required_error: 'Estimated live class is required',
        }),
        hours: zod_1.z.string({
            required_error: 'Hours are required',
        }),
        classDays: zod_1.z.string({
            required_error: 'Class days are required',
        }),
        liveSupportTime: zod_1.z.string({
            required_error: 'Live support time is required',
        }),
        introVideoUrl: zod_1.z.string({
            required_error: 'Intro video URL is required',
        }),
        paymentConditions: zod_1.z.string({
            required_error: 'Payment conditions are required',
        }),
        price: zod_1.z.number({
            required_error: 'Price is required',
        }),
        discountPrice: zod_1.z.number().optional(),
        description: zod_1.z.string({
            required_error: 'Description is required',
        }),
        whatWillYouLearn: zod_1.z.array(zod_1.z.string({
            required_error: 'What will you learn is required',
        })),
        files: zod_1.z.array(topicZod).optional(),
    }),
});
const addTopicValidation = zod_1.z.object({
    body: topicZod,
});
const addVideoValidation = zod_1.z.object({
    body: FileDetails,
});
exports.LiveCourseValidation = {
    addLiveCourseValidation,
    addTopicValidation,
    addVideoValidation,
};
