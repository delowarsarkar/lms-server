import httpStatus from 'http-status';
import ApiError from '../../../errors/ApiError';
import { User } from '../user/user.model';
import { IAnnouncement } from './announcement.interface';
import { Announcement } from './announcement.model';

const createAnnouncement = async (
  data: IAnnouncement
): Promise<IAnnouncement> => {
  const result = await Announcement.create(data);

  return result;
};

const updateAnnouncement = async (
  id: string,
  data: Partial<IAnnouncement>
): Promise<IAnnouncement | null> => {
  const result = await Announcement.findByIdAndUpdate(id, data, { new: true });

  return result;
};

const deleteAnnouncement = async (
  id: string
): Promise<IAnnouncement | null> => {
  const result = await Announcement.findByIdAndDelete(id);
  return result;
};

const getSingleAnnouncement = async (
  id: string
): Promise<IAnnouncement | null> => {
  const result = await Announcement.findById(id);

  return result;
};

const getAllAnnouncement = async (): Promise<IAnnouncement[]> => {
  const result = await Announcement.find();
  return result;
};

const getAnnouncementByStudentId = async (
  studentId: string
): Promise<IAnnouncement[]> => {
  const findUser = await User.findById(studentId);
  if (!findUser?.enrolledCourses) {
    throw new ApiError(
      httpStatus.NOT_FOUND,
      'This user hasn not bought any course yet'
    );
  }

  const announcements = [];

  for (let i = 0; i < findUser?.enrolledCourses?.length; i++) {
    const announcement = await Announcement.find({
      courseId: findUser?.enrolledCourses[i]?.courseId,
    });

    announcements.push(...announcement);
  }
  // console.log(announcements);
  return announcements;
};

export const AnnouncementService = {
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
  getSingleAnnouncement,
  getAllAnnouncement,
  getAnnouncementByStudentId,
};
