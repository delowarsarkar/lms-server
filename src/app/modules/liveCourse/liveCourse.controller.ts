import { Request, Response } from 'express';
import httpStatus from 'http-status';
import catchAsync from '../../../shared/catchAsync';
import sendResponse from '../../../shared/sendResponse';
import { ILiveCourse } from './liveCourse.interface';
import { LiveCourseService } from './liveCourse.service';
import { IUser } from '../user/user.interface';

const addLiveCourse = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;

  const result = await LiveCourseService.addLiveCourse(data);

  sendResponse<ILiveCourse>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Live Course added successfully!',
    data: result,
  });
});

const getSingleLiveCourse = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;

  const result = await LiveCourseService.getSingleLiveCourse(id);

  sendResponse<ILiveCourse>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Live Course fetched successfully!',
    data: result,
  });
});

const getLiveCourses = catchAsync(async (req: Request, res: Response) => {
  const result = await LiveCourseService.getLiveCourses();

  sendResponse<ILiveCourse[]>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Live Courses fetched successfully!',
    data: result,
  });
});

const updateLiveCourse = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const data = req.body;

  const result = await LiveCourseService.updateLiveCourse(id, data);

  sendResponse<ILiveCourse>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Live Course updated successfully!',
    data: result,
  });
});

const deleteLiveCourse = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;

  const result = await LiveCourseService.deleteLiveCourse(id);

  sendResponse<ILiveCourse>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Live Course deleted successfully!',
    data: result,
  });
});

const addTopicToLiveCourse = catchAsync(async (req: Request, res: Response) => {
  const { liveCourseId } = req.params;
  const data = req.body;

  const result = await LiveCourseService.addTopicToLiveCourse(
    liveCourseId,
    data
  );

  sendResponse<ILiveCourse>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Topic added to Live Course successfully!',
    data: result,
  });
});

const deleteTopicFromLiveCourse = catchAsync(
  async (req: Request, res: Response) => {
    const { liveCourseId, topicId } = req.params;

    const result = await LiveCourseService.deleteTopicFromLiveCourse(
      liveCourseId,
      topicId
    );

    sendResponse<ILiveCourse>(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Topic deleted from Live Course successfully!',
      data: result,
    });
  }
);

const addVideoToTopic = catchAsync(async (req: Request, res: Response) => {
  const { liveCourseId, topicId } = req.params;
  const data = req.body;

  const result = await LiveCourseService.addVideoToTopic(
    liveCourseId,
    topicId,
    data
  );

  sendResponse<ILiveCourse>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Video added to topic successfully!',
    data: result,
  });
});

const deleteVideoFromTopic = catchAsync(
  async (req: Request, res: Response) => {
    const { liveCourseId, topicId, videoId } = req.params;

    const result = await LiveCourseService.deleteVideoFromTopic(
      liveCourseId,
      topicId,
      videoId
    );

    sendResponse<ILiveCourse>(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Video deleted from topic successfully!',
      data: result,
    });
  }
);


const addTopicToUser = catchAsync(async (req: Request, res: Response) => {
  const { userId, liveCourseId, topicId } = req.params;

  const result = await LiveCourseService.addTopicToUser(
    userId,
    liveCourseId,
    topicId
  );

  sendResponse<IUser>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Topic added to user successfully!',
    data: result,
  });
});

const deleteTopicFromUser = catchAsync(async (req: Request, res: Response) => {
  const { userId, liveCourseId, topicId } = req.params;

  const result = await LiveCourseService.deleteTopicFromUser(
    userId,
    liveCourseId,
    topicId
  );

  sendResponse<IUser>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Topic deleted from user successfully!',
    data: result,
  });
})

const updatePublishedStatus = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;

  const result = await LiveCourseService.updatePublishedStatus(id);

  sendResponse<ILiveCourse>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Live Course updated successfully!',
    data: result,
  });
});

export const LiveCourseController = {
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
