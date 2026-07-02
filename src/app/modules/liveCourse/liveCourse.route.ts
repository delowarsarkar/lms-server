import express from 'express';
import validateRequest from '../../middlewares/validateRequest';
import { LiveCourseController } from './liveCourse.controller';
import { LiveCourseValidation } from './liveCourse.validation';

const router = express.Router();

router.post(
  '/addLiveCourse',
  validateRequest(LiveCourseValidation.addLiveCourseValidation),
  LiveCourseController.addLiveCourse
);

router.get('/:id', LiveCourseController.getSingleLiveCourse);

router.patch(
  '/:id',
  LiveCourseController.updateLiveCourse
);

router.delete('/:id', LiveCourseController.deleteLiveCourse);

router.get('/', LiveCourseController.getLiveCourses);

router.patch(
  '/addTopic/:liveCourseId',
  validateRequest(LiveCourseValidation.addTopicValidation),
  LiveCourseController.addTopicToLiveCourse
);

router.delete(
  '/deleteTopic/:liveCourseId/:topicId',
  LiveCourseController.deleteTopicFromLiveCourse
);

router.patch(
  '/addVideo/:liveCourseId/:topicId',
  validateRequest(LiveCourseValidation.addVideoValidation),
  LiveCourseController.addVideoToTopic
);

router.delete(
  '/deleteVideo/:liveCourseId/:topicId/:videoId',
  LiveCourseController.deleteVideoFromTopic
);

router.patch(
  '/addTopicToUser/:userId/:liveCourseId/:topicId',
  LiveCourseController.addTopicToUser
);

router.delete(
  '/deleteTopicFromUser/:userId/:liveCourseId/:topicId',
  LiveCourseController.deleteTopicFromUser
);

router.patch('/publish-status/:id', LiveCourseController.updatePublishedStatus);

export const LiveCourseRoutes = router;
