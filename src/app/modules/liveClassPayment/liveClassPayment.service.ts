/* eslint-disable @typescript-eslint/no-explicit-any */
import { Response } from 'express';
import httpStatus from 'http-status';
import mongoose from 'mongoose';
import SSLCommerzPayment from 'sslcommerz-lts';
import { v4 as uuidv4 } from 'uuid';
import config from '../../../config';
import ApiError from '../../../errors/ApiError';
import { User } from '../user/user.model';
import { ILiveClassOrder, ILiveClassPayment } from './liveClassPayment.interface';
import { LiveCourse } from '../liveCourse/liveCourse.model';
import { LiveClassPayment } from './liveClassPayment.model';

const paymentOrder = async (order: ILiveClassPayment, res: Response) => {
  const { studentEmail, liveClassId, price } = order;

  //! check student exist or not. if exist get data
  const student = await User.findOne({ email: studentEmail });
  if (!student) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Student does not exist');
  }
  const { name, email, id } = student;

  // !  check course exist or not. if exist get data
  const course = await LiveCourse.findById({ _id: liveClassId });
  if (!course) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Live Class does not exist');
  }
  const { title } = course;

  //* check student already enrolled or not

  const transectionId = uuidv4();

  const data = {
    total_amount: price,
    currency: 'BDT',
    tran_id: transectionId, // use unique tran_id for each api call
    success_url: `https://lms-server-sigma.vercel.app/api/v1/live-class-payments/payment/success?transectionId=${transectionId}`,
    fail_url: `https://lms-server-sigma.vercel.app/api/v1/live-class-payments/payment/fail?transectionId=${transectionId}`,
    cancel_url: `https://lms-server-sigma.vercel.app/api/v1/orders/payment/cancel?transectionId=${transectionId}`,
    ipn_url:
      'https://lms-server-sigma.vercel.app/api/v1/live-class-payments/payment/ipn',
    shipping_method: 'Courier',
    product_name: title,
    product_category: 'Live Class',
    product_profile: 'general',
    cus_name: name,
    cus_email: email,
    cus_add1: 'Dhaka',
    cus_add2: 'Dhaka',
    cus_city: 'Dhaka',
    cus_state: 'Dhaka',
    cus_postcode: '1000',
    cus_country: 'Bangladesh',
    cus_phone: '01711111111',
    cus_fax: '01711111111',
    ship_name: 'Customer Name',
    ship_add1: 'Dhaka',
    ship_add2: 'Dhaka',
    ship_city: 'Dhaka',
    ship_state: 'Dhaka',
    ship_postcode: 1000,
    ship_country: 'Bangladesh',
  };

  const store_id = config.storeId;
  const store_passwd = config.storePassword;
  const is_live = false; //true for live, false for sandbox

  const sslcz = new SSLCommerzPayment(store_id, store_passwd, is_live);

  sslcz.init(data).then(async (apiResponse: any) => {
    // console.log(apiResponse.failedreason);
    if (apiResponse.status === 'FAILED') {
      throw new ApiError(httpStatus.BAD_REQUEST, 'Payment Failed');
    }

    // eslint-disable-next-line prefer-const
    let GatewayPageURL = apiResponse.GatewayPageURL;

    const data = {
      studentId: id,
      liveClassId,
      transectionId,
      paid: false,
      amount: price,
      sessionkey: apiResponse.sessionkey,
    };
    await LiveClassPayment.create(data);

    res.send({ url: GatewayPageURL });
  });
};

const paymentSuccess = async (transectionId: any, res: Response) => {
  const order = await LiveClassPayment.findOneAndUpdate(
    { transectionId },
    {
      $set: {
        paid: true,
      },
    },
    {
      new: true,
    }
  );

  let userRole;

  if (order?.paid) {
    const session = await mongoose.startSession();
    try {
      session.startTransaction();

      const student = await User.findByIdAndUpdate(
        { _id: order.studentId },
        {
          $set: {
            role: 'student',
          },
          $push: {
            enrolledLiveClass: {
              liveCourseId: order.liveClassId,
            },
          },
        },
        {
          new: true,
        }
      );

      userRole = student?.role;
      console.log(student);

      // await Course.findByIdAndUpdate(
      //   { _id: order.courseId },
      //   {
      //     $inc: {
      //       totalEnrolled: 1,
      //     },
      //   },
      //   {
      //     new: true,
      //   }
      // );

      await session.commitTransaction();
      await session.endSession();
    } catch (error) {
      await session.abortTransaction();
      await session.endSession();
      throw error;
    }
  }

  if (order?.paid && userRole === 'student') {
    res.redirect(
      `https://dminstitutebd.vercel.app/live-classes/payment/${transectionId}`
    );
  }
};

const paymentFail = async (transectionId: any, res: Response) => {
  const result = await LiveClassPayment.findOneAndDelete({ transectionId });

  if (!result?.paid) {
    res.redirect(
      `https://dminstitutebd.vercel.app/live-classes/payment/${transectionId}`
    );
  }
};

const paymentCancel = async (transectionId: any, res: Response) => {
  const result = await LiveClassPayment.findOneAndDelete({ transectionId });

  if (!result?.paid) {
    res.redirect(`https://dminstitutebd.vercel.app/payment/status/failed`);
  }
};

// by transenction id
const getSingleOrder = async (transectionId: string): Promise<ILiveClassOrder> => {
  const result = await LiveClassPayment.findOne({ transectionId })
    .populate('studentId')
    .populate('liveClassId');

  if (!result) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Order does not exist');
  }

  return result;
};

const getOrdersByStudentId = async (studentId: string): Promise<ILiveClassOrder[]> => {
  const result = await LiveClassPayment.find({ studentId })
    .populate('studentId')
    .populate('liveClassId');

  if (!result) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Orders did not exist');
  }

  return result;
};

const getOrdersByCourseId = async (id: string): Promise<ILiveClassOrder[]> => {
  const result = await LiveClassPayment.find({ liveClassId: id })
    .populate('studentId')
    .populate('liveClassId');

  if (!result) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Orders did not exist');
  }

  return result;
};

export const LiveClassPaymentService = {
  paymentOrder,
  paymentSuccess,
  paymentFail,
  getSingleOrder,
  getOrdersByStudentId,
  getOrdersByCourseId,
  paymentCancel,
};
