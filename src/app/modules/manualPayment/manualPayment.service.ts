import httpStatus from 'http-status';
import mongoose from 'mongoose';
import ApiError from '../../../errors/ApiError';
import { Course } from '../course/course.model';
import { User } from '../user/user.model';
import { IManualPayment } from './manualPayment.interface';
import { ManualPayment } from './manualPayment.model';

const addManualPayment = async (payload: IManualPayment) => {
  const { studentId, courseId } = payload;

  const student = await User.findById(studentId);
  if (!student) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Student does not exist');
  }

  // !  check course exist or not. if exist get data
  const course = await Course.findById({ _id: courseId });
  if (!course) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Course does not exist');
  }

  const data = {
    ...payload,
    paid: false,
  };

  const result = await ManualPayment.create(data);

  return result;
};

// const addManualPayment = async (payload: IManualPayment, image: string) => {
//   const { studentId, courseId } = payload;

//   const student = await User.findById(studentId);
//   if (!student) {
//     throw new ApiError(httpStatus.NOT_FOUND, 'Student does not exist');
//   }

//   // !  check course exist or not. if exist get data
//   const course = await Course.findById({ _id: courseId });
//   if (!course) {
//     throw new ApiError(httpStatus.NOT_FOUND, 'Course does not exist');
//   }

//   const data = {
//     ...payload,
//     image,
//     paid: false,
//   };

//   const result = await ManualPayment.create(data);

//   return result;
// };

const paymentSuccess = async (orderId: string) => {
  const isOrderexist = await ManualPayment.findById(orderId);

  if (!isOrderexist) {
    throw new ApiError(httpStatus.UNAUTHORIZED, 'You dont have any order!');
  }

  const order = await ManualPayment.findOneAndUpdate(
    { _id: orderId },
    {
      $set: {
        paid: true,
      },
    },
    {
      new: true,
    }
  );

  if (order?.paid) {
    const session = await mongoose.startSession();
    try {
      session.startTransaction();

      await User.findByIdAndUpdate(
        { _id: order.studentId },
        {
          $set: {
            role: 'student',
          },
          $push: {
            enrolledCourses: {
              courseId: order.courseId,
            },
          },
        },
        {
          new: true,
        }
      );

      await Course.findByIdAndUpdate(
        { _id: order.courseId },
        {
          $inc: {
            totalEnrolled: 1,
          },
        },
        {
          new: true,
        }
      );

      await session.commitTransaction();
      await session.endSession();
    } catch (error) {
      await session.abortTransaction();
      await session.endSession();
      throw error;
    }
  }

  return order;
};

const getPayments = async () => {
  const result = await ManualPayment.find({})
    .populate('studentId')
    .populate('courseId');
  return result;
};

const getPaymentById = async (id: string) => {
  const result = await ManualPayment.findById(id)
    .populate('studentId')
    .populate('courseId');
  return result;
};

export const ManualPaymentService = {
  addManualPayment,
  paymentSuccess,
  getPayments,
  getPaymentById,
};
