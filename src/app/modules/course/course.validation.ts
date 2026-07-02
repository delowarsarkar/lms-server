import { z } from 'zod';

const filesSchema = z.object({
  title: z.string({
    required_error: 'Title is required.',
  }),
  vurl: z.string({
    required_error: 'Video URL is required.',
  }),
});

const addCourseSchema = z.object({
  body: z.object({
    title: z.string({
      required_error: 'Title is required.',
    }),
    price: z.number({
      required_error: 'Price is required.',
    }),
    thumbnail: z.string({
      required_error: 'Thumbnail is required.',
    }),
    totalEnrolled: z.number().optional(),
    totalLessons: z.number({
      required_error: 'Total Lessons is required.',
    }),
    duration: z.string({
      required_error: 'Duration is required.',
    }),
    introvdo: z.string({
      required_error: 'Introduction Video is required.',
    }),
    level: z.enum(['Beginner', 'Intermediate', 'Expert'], {
      required_error:
        'Invalid level. Please select from: Beginner, Intermediate, Expert',
    }),
    badge: z.enum(['Normal', 'Popular', 'Top'], {
      required_error: 'Invalid badge. Please select from: Normal, Popular, Top',
    }),
    discountPrice: z.number().optional(),
    language: z.enum(['Bengali', 'English', 'Hindi'], {
      required_error:
        'Invalid language. Please select from: Bengali, English, Hindi',
    }),
    accessibility: z.string({
      required_error: 'Accessibility is required.',
    }),
    rating: z
      .object({
        total_rating: z.number({
          required_error: 'Total Rating is required.',
        }),
        total_people: z.number({
          required_error: 'Total People is required.',
        }),
      })
      .optional(),
    details: z.object({
      description: z.string({
        required_error: 'Description is required.',
      }),
      certificate_details: z.string().optional(),
      for_whom: z.string().optional(),
    }),
    type: z.string({
      required_error: 'Type is required.',
    }),
    instructor: z.string({
      required_error: 'Instructor ID is required.',
    }),
    category: z.string({
      required_error: 'Category is required.',
    }),
    files: z.array(
      z.object({
        title: z.string({
          required_error: 'Title is required.',
        }),
        details: z.array(filesSchema),
      })
    ),
  }),
});

const updateCourseSchema = z.object({
  body: z.object({
    title: z.string().optional(),
    price: z.number().optional(),
    thumbnail: z.string().optional(),
    totalEnrolled: z.number().optional(),
    totalLessons: z.number().optional(),
    duration: z.string().optional(),
    introvdo: z.string().optional(),
    level: z.enum(['Beginner', 'Intermediate', 'Expert']).optional(),
    badge: z.enum(['Normal', 'Popular', 'Top']).optional(),
    language: z.enum(['Bengali', 'English', 'Hindi']).optional(),
    accessibility: z.string().optional(),
    rating: z
      .object({
        total_rating: z.number().optional(),
        total_people: z.number().optional(),
      })
      .optional(),
    details: z
      .object({
        description: z.string(),
        certificate_details: z.string().optional(),
        for_whom: z.string().optional(),
      })
      .optional(),
    type: z.string().optional(),
    instructor: z.string().optional(),
    discountPrice: z.number().optional(),
    category: z.string().optional(),
    files: z
      .array(
        z
          .object({
            title: z.string({
              required_error: 'Title is required.',
            }),
            details: z.array(filesSchema),
          })
          .optional()
      )
      .optional(),
  }),
});

const addLessonSchema = z.object({
  body: z.object({
    title: z.string({
      required_error: 'Title is required',
    }),
    video: z.string({
      required_error: 'Video is required',
    }),
  }),
});

export const CourseValidation = {
  addCourseSchema,
  updateCourseSchema,
  addLessonSchema,
};
