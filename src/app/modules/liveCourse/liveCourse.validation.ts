import { z } from 'zod';

const FileDetails = z.object({
  title: z.string({
    required_error: 'Title is required',
  }),
  vurl: z.string({
    required_error: 'Video URL is required',
  }),
});

const topicZod = z.object({
  topic: z.string({
    required_error: 'Topic name is required',
  }),
  details: z.array(FileDetails).optional(),
});

const addLiveCourseValidation = z.object({
  body: z.object({
    title: z.string({
      required_error: 'Title is required',
    }),
    batch: z.string({
      required_error: 'Batch is required',
    }),
    thumbnail: z.string({
      required_error: 'Thumbnail is required',
    }),
    instructor: z.string({
      required_error: 'Instructor is required',
    }),
    estimatedMonths: z.string({
      required_error: 'Estimated months are required',
    }),
    liveSupport: z.string({
      required_error: 'Live support is required',
    }),
    estimateLiveClass: z.string({
      required_error: 'Estimated live class is required',
    }),
    hours: z.string({
      required_error: 'Hours are required',
    }),
    classDays: z.string({
      required_error: 'Class days are required',
    }),
    liveSupportTime: z.string({
      required_error: 'Live support time is required',
    }),
    introVideoUrl: z.string({
      required_error: 'Intro video URL is required',
    }),
    paymentConditions: z.string({
      required_error: 'Payment conditions are required',
    }),
    price: z.number({
      required_error: 'Price is required',
    }),
    discountPrice: z.number().optional(),
    description: z.string({
      required_error: 'Description is required',
    }),
    whatWillYouLearn: z.array(
      z.string({
        required_error: 'What will you learn is required',
      })
    ),
    files: z.array(topicZod).optional(),
  }),
});


const addTopicValidation = z.object({
  body: topicZod,
});

const addVideoValidation = z.object({
  body: FileDetails,
});

export const LiveCourseValidation = {
  addLiveCourseValidation,
  addTopicValidation,
  addVideoValidation,
};
