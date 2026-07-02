"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LiveClassPaymentService = void 0;
const http_status_1 = __importDefault(require("http-status"));
const mongoose_1 = __importDefault(require("mongoose"));
const sslcommerz_lts_1 = __importDefault(require("sslcommerz-lts"));
const uuid_1 = require("uuid");
const config_1 = __importDefault(require("../../../config"));
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const user_model_1 = require("../user/user.model");
const liveCourse_model_1 = require("../liveCourse/liveCourse.model");
const liveClassPayment_model_1 = require("./liveClassPayment.model");
const paymentOrder = (order, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { studentEmail, liveClassId, price } = order;
    //! check student exist or not. if exist get data
    const student = yield user_model_1.User.findOne({ email: studentEmail });
    if (!student) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'Student does not exist');
    }
    const { name, email, id } = student;
    // !  check course exist or not. if exist get data
    const course = yield liveCourse_model_1.LiveCourse.findById({ _id: liveClassId });
    if (!course) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'Live Class does not exist');
    }
    const { title } = course;
    //* check student already enrolled or not
    const transectionId = (0, uuid_1.v4)();
    const data = {
        total_amount: price,
        currency: 'BDT',
        tran_id: transectionId,
        success_url: `https://lms-server-sigma.vercel.app/api/v1/live-class-payments/payment/success?transectionId=${transectionId}`,
        fail_url: `https://lms-server-sigma.vercel.app/api/v1/live-class-payments/payment/fail?transectionId=${transectionId}`,
        cancel_url: `https://lms-server-sigma.vercel.app/api/v1/orders/payment/cancel?transectionId=${transectionId}`,
        ipn_url: 'https://lms-server-sigma.vercel.app/api/v1/live-class-payments/payment/ipn',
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
    const store_id = config_1.default.storeId;
    const store_passwd = config_1.default.storePassword;
    const is_live = false; //true for live, false for sandbox
    const sslcz = new sslcommerz_lts_1.default(store_id, store_passwd, is_live);
    sslcz.init(data).then((apiResponse) => __awaiter(void 0, void 0, void 0, function* () {
        // console.log(apiResponse.failedreason);
        if (apiResponse.status === 'FAILED') {
            throw new ApiError_1.default(http_status_1.default.BAD_REQUEST, 'Payment Failed');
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
        yield liveClassPayment_model_1.LiveClassPayment.create(data);
        res.send({ url: GatewayPageURL });
    }));
});
const paymentSuccess = (transectionId, res) => __awaiter(void 0, void 0, void 0, function* () {
    const order = yield liveClassPayment_model_1.LiveClassPayment.findOneAndUpdate({ transectionId }, {
        $set: {
            paid: true,
        },
    }, {
        new: true,
    });
    let userRole;
    if (order === null || order === void 0 ? void 0 : order.paid) {
        const session = yield mongoose_1.default.startSession();
        try {
            session.startTransaction();
            const student = yield user_model_1.User.findByIdAndUpdate({ _id: order.studentId }, {
                $set: {
                    role: 'student',
                },
                $push: {
                    enrolledLiveClass: {
                        liveCourseId: order.liveClassId,
                    },
                },
            }, {
                new: true,
            });
            userRole = student === null || student === void 0 ? void 0 : student.role;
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
            yield session.commitTransaction();
            yield session.endSession();
        }
        catch (error) {
            yield session.abortTransaction();
            yield session.endSession();
            throw error;
        }
    }
    if ((order === null || order === void 0 ? void 0 : order.paid) && userRole === 'student') {
        res.redirect(`https://dminstitutebd.vercel.app/live-classes/payment/${transectionId}`);
    }
});
const paymentFail = (transectionId, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield liveClassPayment_model_1.LiveClassPayment.findOneAndDelete({ transectionId });
    if (!(result === null || result === void 0 ? void 0 : result.paid)) {
        res.redirect(`https://dminstitutebd.vercel.app/live-classes/payment/${transectionId}`);
    }
});
const paymentCancel = (transectionId, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield liveClassPayment_model_1.LiveClassPayment.findOneAndDelete({ transectionId });
    if (!(result === null || result === void 0 ? void 0 : result.paid)) {
        res.redirect(`https://dminstitutebd.vercel.app/payment/status/failed`);
    }
});
// by transenction id
const getSingleOrder = (transectionId) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield liveClassPayment_model_1.LiveClassPayment.findOne({ transectionId })
        .populate('studentId')
        .populate('liveClassId');
    if (!result) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'Order does not exist');
    }
    return result;
});
const getOrdersByStudentId = (studentId) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield liveClassPayment_model_1.LiveClassPayment.find({ studentId })
        .populate('studentId')
        .populate('liveClassId');
    if (!result) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'Orders did not exist');
    }
    return result;
});
const getOrdersByCourseId = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield liveClassPayment_model_1.LiveClassPayment.find({ liveClassId: id })
        .populate('studentId')
        .populate('liveClassId');
    if (!result) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'Orders did not exist');
    }
    return result;
});
exports.LiveClassPaymentService = {
    paymentOrder,
    paymentSuccess,
    paymentFail,
    getSingleOrder,
    getOrdersByStudentId,
    getOrdersByCourseId,
    paymentCancel,
};
