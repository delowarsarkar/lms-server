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
exports.CertificateService = void 0;
const http_status_1 = __importDefault(require("http-status"));
const uuid_1 = require("uuid");
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const user_model_1 = require("../user/user.model");
const cerDes_interface_model_1 = require("../certificateDescription/cerDes.interface.model");
const certificate_model_1 = require("./certificate.model");
const generateCertificate = (studentId, courseId) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const isCertificateExist = yield certificate_model_1.Certificate.findOne({
        courseId: courseId,
        studentId: studentId,
    })
        .populate('courseId')
        .populate('studentId');
    if (isCertificateExist) {
        return isCertificateExist;
    }
    const studentDetails = yield user_model_1.User.findById({ _id: studentId });
    if (!studentDetails) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'Student not found');
    }
    const isCompleted = (_a = studentDetails === null || studentDetails === void 0 ? void 0 : studentDetails.completedCourses) === null || _a === void 0 ? void 0 : _a.find((completedCourse) => completedCourse.course.toString() === courseId.toString());
    if (!isCompleted) {
        throw new ApiError_1.default(http_status_1.default.BAD_REQUEST, 'Course not completed by student');
    }
    const stuEmail = studentDetails.email.split('@')[0];
    const randomString = (0, uuid_1.v4)().substring(0, 4);
    const certificateId = `DMI-${stuEmail}${randomString}`;
    const randomDescription = yield cerDes_interface_model_1.CertificateDescription.aggregate([
        { $sample: { size: 1 } }, // Retrieve one random document
    ]);
    const certificate = {
        certificateId,
        studentId: studentDetails._id,
        studentEmail: studentDetails.email,
        courseId: isCompleted.course,
        description: ((_b = randomDescription[0]) === null || _b === void 0 ? void 0 : _b.description) || 'He is outstanding',
    };
    const certificateDetails = yield certificate_model_1.Certificate.create(certificate);
    // console.log(certificateDetails);
    if (!certificateDetails) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'Certificate not generated');
    }
    return yield certificate_model_1.Certificate.findById({ _id: certificateDetails._id })
        .populate('courseId')
        .populate('studentId');
});
const checkCertificate = (certificateId) => __awaiter(void 0, void 0, void 0, function* () {
    const certificate = yield certificate_model_1.Certificate.findOne({
        certificateId: certificateId,
    })
        .populate('courseId')
        .populate('studentId');
    if (!certificate) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'Certificate not found');
    }
    return certificate;
});
const getAllCertificates = () => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield certificate_model_1.Certificate.find();
    return result;
});
exports.CertificateService = {
    generateCertificate,
    checkCertificate,
};
