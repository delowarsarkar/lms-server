import httpStatus from 'http-status';
import { v4 as uuidv4 } from 'uuid';
import ApiError from '../../../errors/ApiError';
import { User } from '../user/user.model';

import { CertificateDescription } from '../certificateDescription/cerDes.interface.model';
import { ICompleted } from '../user/user.interface';
import { ICertificate } from './certificate.interface';
import { Certificate } from './certificate.model';

const generateCertificate = async (studentId: string, courseId: string) => {
  const isCertificateExist = await Certificate.findOne({
    courseId: courseId,
    studentId: studentId,
  })
    .populate('courseId')
    .populate('studentId');

  if (isCertificateExist) {
    return isCertificateExist;
  }

  const studentDetails = await User.findById({ _id: studentId });
  if (!studentDetails) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Student not found');
  }

  const isCompleted: ICompleted | undefined =
    studentDetails?.completedCourses?.find(
      (completedCourse: ICompleted) =>
        completedCourse.course.toString() === courseId.toString()
    );

  if (!isCompleted) {
    throw new ApiError(
      httpStatus.BAD_REQUEST,
      'Course not completed by student'
    );
  }

  const stuEmail = studentDetails.email.split('@')[0];
  const randomString = uuidv4().substring(0, 4);
  const certificateId = `DMI-${stuEmail}${randomString}`

  const randomDescription = await CertificateDescription.aggregate([
    { $sample: { size: 1 } }, // Retrieve one random document
  ]);

  const certificate: ICertificate = {
    certificateId,
    studentId: studentDetails._id,
    studentEmail: studentDetails.email,
    courseId: isCompleted.course,
    description: randomDescription[0]?.description || 'He is outstanding',
  };

  const certificateDetails = await Certificate.create(certificate);
  // console.log(certificateDetails);
  if (!certificateDetails) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Certificate not generated');
  }
  return await Certificate.findById({ _id: certificateDetails._id })
    .populate('courseId')
    .populate('studentId');
};

const checkCertificate = async (certificateId: string) => {
  const certificate = await Certificate.findOne({
    certificateId: certificateId,
  })
    .populate('courseId')
    .populate('studentId');
  if (!certificate) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Certificate not found');
  }
  return certificate;
};



const getAllCertificates = async () => {
  const result = await Certificate.find();

  return result;
};

export const CertificateService = {
  generateCertificate,
  checkCertificate,
};
