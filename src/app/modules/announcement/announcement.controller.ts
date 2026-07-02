import { Request, Response } from 'express';
import httpStatus from 'http-status';
import catchAsync from '../../../shared/catchAsync';
import sendResponse from '../../../shared/sendResponse';
import { AnnouncementService } from './announcement.service';

const createAnnouncement = catchAsync(async (req: Request, res: Response) => {
  const data = req.body;

  const result = await AnnouncementService.createAnnouncement(data);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Announcement created successfully !',
    data: result,
  });
});

const updateAnnouncement = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;
  const data = req.body;

  const result = await AnnouncementService.updateAnnouncement(id, data);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Announcement updated successfully !',
    data: result,
  });
});

const deleteAnnouncement = catchAsync(async (req: Request, res: Response) => {
  const id = req.params.id;

  const result = await AnnouncementService.deleteAnnouncement(id);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Announcement deleted successfully !',
    data: result,
  });
});

const getSingleAnnouncement = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;

    const result = await AnnouncementService.getSingleAnnouncement(id);

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Announcement fetched successfully !',
      data: result,
    });
  }
);

const getAllAnnouncement = catchAsync(async (req: Request, res: Response) => {
  const result = await AnnouncementService.getAllAnnouncement();

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Announcements fetched successfully !',
    data: result,
  });
});

const getAnnouncementByStudentId = catchAsync(
  async (req: Request, res: Response) => {
    const studentId = req.params.studentId;

    const result = await AnnouncementService.getAnnouncementByStudentId(
      studentId
    );

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Announcements for each student fetched successfully !',
      data: result,
    });
  }
);

export const AnnouncementController = {
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
  getSingleAnnouncement,
  getAllAnnouncement,
  getAnnouncementByStudentId,
};
