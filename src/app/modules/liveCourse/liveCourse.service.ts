import httpStatus from 'http-status';
import ApiError from '../../../errors/ApiError';
import { IUser } from '../user/user.interface';
import { User } from '../user/user.model';
import { FileDetails, ILiveCourse, Topic } from './liveCourse.interface';
import { LiveCourse } from './liveCourse.model';

const addLiveCourse = async (data: ILiveCourse): Promise<ILiveCourse> => {
  const result = await LiveCourse.create(data);

  return result;
};

const getSingleLiveCourse = async (id: string): Promise<ILiveCourse | null> => {
  const result = await LiveCourse.findById(id).populate('instructor');

  return result;
};

const getLiveCourses = async (): Promise<ILiveCourse[]> => {
  const result = await LiveCourse.find().populate('instructor');

  return result;
};

const updateLiveCourse = async (
  id: string,
  data: Partial<ILiveCourse>
): Promise<ILiveCourse | null> => {
  // eslint-disable-next-line no-unused-vars, @typescript-eslint/no-unused-vars
  const { files, ...others } = data;

  const result = await LiveCourse.findByIdAndUpdate(id, others, { new: true });

  return result;
};

const deleteLiveCourse = async (id: string): Promise<ILiveCourse | null> => {
  const result = await LiveCourse.findByIdAndDelete(id);

  return result;
};

const addTopicToLiveCourse = async (
  id: string,
  topic: Topic
): Promise<ILiveCourse | null> => {
  const liveCourse = await LiveCourse.findById(id);

  if (!liveCourse) {
    throw new ApiError(httpStatus.NOT_FOUND, 'LiveCourse not found');
  }

  const files = liveCourse.files || [];
  const result = await LiveCourse.findByIdAndUpdate(
    id,
    { files: [...files, topic] },
    { new: true }
  );

  return result;
};

const deleteTopicFromLiveCourse = async (
  id: string,
  topicId: string
): Promise<ILiveCourse | null> => {
  const liveCourse = await LiveCourse.findById(id);
  // console.log(liveCourse);

  if (!liveCourse) {
    throw new ApiError(httpStatus.NOT_FOUND, 'LiveCourse not found');
  }

  const result = await LiveCourse.findByIdAndUpdate(
    id,
    { $pull: { files: { _id: topicId } } },
    { new: true }
  );

  return result;
};

const addVideoToTopic = async (
  id: string,
  topicId: string,
  payload: FileDetails
) => {
  const liveCourse = await LiveCourse.findById(id);

  if (!liveCourse) {
    throw new ApiError(httpStatus.NOT_FOUND, 'LiveCourse not found');
  }

  const files = liveCourse.files || [];

  const topic = files.find(t => t._id?.toString() === topicId);

  if (!topic) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Topic not found');
  }

  const details = topic.details || [];

  const result = await LiveCourse.findOneAndUpdate(
    { _id: id, 'files._id': topicId },
    { $set: { 'files.$.details': [...details, payload] } },
    { new: true }
  );
  return result;
};

const deleteVideoFromTopic = async (
  id: string,
  topicId: string,
  videoId: string
) => {
  const liveCourse = await LiveCourse.findById(id);

  if (!liveCourse) {
    throw new ApiError(httpStatus.NOT_FOUND, 'LiveCourse not found');
  }

  const files = liveCourse.files || [];
  const topic = files.find(t => t._id?.toString() === topicId);

  if (!topic) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Topic not found');
  }

  const details = topic.details || [];
  const result = await LiveCourse.findOneAndUpdate(
    { _id: id, 'files._id': topicId },
    {
      $set: {
        'files.$.details': details.filter(v => v._id?.toString() !== videoId),
      },
    },
    { new: true }
  );

  return result;
};

const addTopicToUser = async (
  id: string,
  courseId: string,
  topicId: string
): Promise<IUser | null> => {
  const isStudent = await User.findById(id);

  if (!isStudent) {
    throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
  }

  const enrolledLiveClass = isStudent.enrolledLiveClass || [];
  const index = enrolledLiveClass.findIndex(
    enrollment => enrollment.liveCourseId.toString() === courseId
  );

  if (index === -1) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Course not found');
  }

  const course = enrolledLiveClass[index];
  course.topics = course.topics || [];
  course.topics.push(topicId);

  const updateStudent = await User.findByIdAndUpdate(
    id,
    { enrolledLiveClass },
    { new: true }
  );

  return updateStudent;
};

const deleteTopicFromUser = async (
  id: string,
  courseId: string,
  topicId: string
) => {
  const isStudent = await User.findById(id);

  if (!isStudent) {
    throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
  }

  const enrolledLiveClass = isStudent.enrolledLiveClass || [];
  const index = enrolledLiveClass.findIndex(
    enrollment => enrollment.liveCourseId.toString() === courseId
  );

  if (index === -1) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Course not found');
  }

  const course = enrolledLiveClass[index];
  const topicIndex = course.topics?.indexOf(topicId);

  if (typeof topicIndex !== 'undefined' && course.topics) {
    course.topics.splice(topicIndex, 1);
  }

  const updateStudent = await User.findByIdAndUpdate(
    id,
    { $set: { enrolledLiveClass } },
    { new: true }
  );

  return updateStudent;
};

const updatePublishedStatus = async (liveCourseId: string) => {
  const liveCourse = await LiveCourse.findById({ _id: liveCourseId });

  if (!liveCourse) {
    throw new ApiError(httpStatus.NOT_FOUND, 'LiveCourse not found');
  }

  const result = await LiveCourse.findByIdAndUpdate(
    { _id: liveCourseId},
    {
      $set: {
        published: !liveCourse.published,
      }
    },
    { new: true }
  );

  return result;
}

export const LiveCourseService = {
  addLiveCourse,
  getSingleLiveCourse,
  getLiveCourses,
  updateLiveCourse,
  deleteLiveCourse,
  addTopicToLiveCourse,
  deleteTopicFromLiveCourse,
  addVideoToTopic,
  deleteVideoFromTopic,
  addTopicToUser,
  deleteTopicFromUser,
  updatePublishedStatus
};
