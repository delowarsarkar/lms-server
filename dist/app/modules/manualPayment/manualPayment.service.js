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
exports.ManualPaymentService = void 0;
const http_status_1 = __importDefault(require("http-status"));
const mongoose_1 = __importDefault(require("mongoose"));
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const course_model_1 = require("../course/course.model");
const user_model_1 = require("../user/user.model");
const manualPayment_model_1 = require("./manualPayment.model");
const addManualPayment = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const { studentId, courseId } = payload;
    const student = yield user_model_1.User.findById(studentId);
    if (!student) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'Student does not exist');
    }
    // !  check course exist or not. if exist get data
    const course = yield course_model_1.Course.findById({ _id: courseId });
    if (!course) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'Course does not exist');
    }
    const data = Object.assign(Object.assign({}, payload), { paid: false });
    const result = yield manualPayment_model_1.ManualPayment.create(data);
    return result;
});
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
const paymentSuccess = (orderId) => __awaiter(void 0, void 0, void 0, function* () {
    const isOrderexist = yield manualPayment_model_1.ManualPayment.findById(orderId);
    if (!isOrderexist) {
        throw new ApiError_1.default(http_status_1.default.UNAUTHORIZED, 'You dont have any order!');
    }
    const order = yield manualPayment_model_1.ManualPayment.findOneAndUpdate({ _id: orderId }, {
        $set: {
            paid: true,
        },
    }, {
        new: true,
    });
    if (order === null || order === void 0 ? void 0 : order.paid) {
        const session = yield mongoose_1.default.startSession();
        try {
            session.startTransaction();
            yield user_model_1.User.findByIdAndUpdate({ _id: order.studentId }, {
                $set: {
                    role: 'student',
                },
                $push: {
                    enrolledCourses: {
                        courseId: order.courseId,
                    },
                },
            }, {
                new: true,
            });
            yield course_model_1.Course.findByIdAndUpdate({ _id: order.courseId }, {
                $inc: {
                    totalEnrolled: 1,
                },
            }, {
                new: true,
            });
            yield session.commitTransaction();
            yield session.endSession();
        }
        catch (error) {
            yield session.abortTransaction();
            yield session.endSession();
            throw error;
        }
    }
    return order;
});
const getPayments = () => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield manualPayment_model_1.ManualPayment.find({})
        .populate('studentId')
        .populate('courseId');
    return result;
});
const getPaymentById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield manualPayment_model_1.ManualPayment.findById(id)
        .populate('studentId')
        .populate('courseId');
    return result;
});
exports.ManualPaymentService = {
    addManualPayment,
    paymentSuccess,
    getPayments,
    getPaymentById,
};
