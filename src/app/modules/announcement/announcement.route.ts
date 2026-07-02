import express from 'express';
import { AnnouncementController } from './announcement.controller';

const router = express.Router();

router.post(
  '/create-announcement',
  AnnouncementController.createAnnouncement
);

router.patch(
  '/update-announcement/:id',
  AnnouncementController.updateAnnouncement
);

router.delete(
  '/delete-announcement/:id',
  AnnouncementController.deleteAnnouncement
);

router.get(
  '/:id',
  AnnouncementController.getSingleAnnouncement
);

router.get(
  '/',
  AnnouncementController.getAllAnnouncement
);

router.get(
  '/student/:studentId',
  AnnouncementController.getAnnouncementByStudentId
);

export const AnnouncementRoutes = router;
