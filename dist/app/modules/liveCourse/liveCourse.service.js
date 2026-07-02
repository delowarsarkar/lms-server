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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LiveCourseService = void 0;
const http_status_1 = __importDefault(require("http-status"));
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const user_model_1 = require("../user/user.model");
const liveCourse_model_1 = require("./liveCourse.model");
const addLiveCourse = (data) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield liveCourse_model_1.LiveCourse.create(data);
    return result;
});
const getSingleLiveCourse = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield liveCourse_model_1.LiveCourse.findById(id).populate('instructor');
    return result;
});
const getLiveCourses = () => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield liveCourse_model_1.LiveCourse.find().populate('instructor');
    return result;
});
const updateLiveCourse = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    // eslint-disable-next-line no-unused-vars, @typescript-eslint/no-unused-vars
    const { files } = data, others = __rest(data, ["files"]);
    const result = yield liveCourse_model_1.LiveCourse.findByIdAndUpdate(id, others, { new: true });
    return result;
});
const deleteLiveCourse = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield liveCourse_model_1.LiveCourse.findByIdAndDelete(id);
    return result;
});
const addTopicToLiveCourse = (id, topic) => __awaiter(void 0, void 0, void 0, function* () {
    const liveCourse = yield liveCourse_model_1.LiveCourse.findById(id);
    if (!liveCourse) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'LiveCourse not found');
    }
    const files = liveCourse.files || [];
    const result = yield liveCourse_model_1.LiveCourse.findByIdAndUpdate(id, { files: [...files, topic] }, { new: true });
    return result;
});
const deleteTopicFromLiveCourse = (id, topicId) => __awaiter(void 0, void 0, void 0, function* () {
    const liveCourse = yield liveCourse_model_1.LiveCourse.findById(id);
    // console.log(liveCourse);
    if (!liveCourse) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'LiveCourse not found');
    }
    const result = yield liveCourse_model_1.LiveCourse.findByIdAndUpdate(id, { $pull: { files: { _id: topicId } } }, { new: true });
    return result;
});
const addVideoToTopic = (id, topicId, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const liveCourse = yield liveCourse_model_1.LiveCourse.findById(id);
    if (!liveCourse) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'LiveCourse not found');
    }
    const files = liveCourse.files || [];
    const topic = files.find(t => { var _a; return ((_a = t._id) === null || _a === void 0 ? void 0 : _a.toString()) === topicId; });
    if (!topic) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'Topic not found');
    }
    const details = topic.details || [];
    const result = yield liveCourse_model_1.LiveCourse.findOneAndUpdate({ _id: id, 'files._id': topicId }, { $set: { 'files.$.details': [...details, payload] } }, { new: true });
    return result;
});
const deleteVideoFromTopic = (id, topicId, videoId) => __awaiter(void 0, void 0, void 0, function* () {
    const liveCourse = yield liveCourse_model_1.LiveCourse.findById(id);
    if (!liveCourse) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'LiveCourse not found');
    }
    const files = liveCourse.files || [];
    const topic = files.find(t => { var _a; return ((_a = t._id) === null || _a === void 0 ? void 0 : _a.toString()) === topicId; });
    if (!topic) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'Topic not found');
    }
    const details = topic.details || [];
    const result = yield liveCourse_model_1.LiveCourse.findOneAndUpdate({ _id: id, 'files._id': topicId }, {
        $set: {
            'files.$.details': details.filter(v => { var _a; return ((_a = v._id) === null || _a === void 0 ? void 0 : _a.toString()) !== videoId; }),
        },
    }, { new: true });
    return result;
});
const addTopicToUser = (id, courseId, topicId) => __awaiter(void 0, void 0, void 0, function* () {
    const isStudent = yield user_model_1.User.findById(id);
    if (!isStudent) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'User not found');
    }
    const enrolledLiveClass = isStudent.enrolledLiveClass || [];
    const index = enrolledLiveClass.findIndex(enrollment => enrollment.liveCourseId.toString() === courseId);
    if (index === -1) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'Course not found');
    }
    const course = enrolledLiveClass[index];
    course.topics = course.topics || [];
    course.topics.push(topicId);
    const updateStudent = yield user_model_1.User.findByIdAndUpdate(id, { enrolledLiveClass }, { new: true });
    return updateStudent;
});
const deleteTopicFromUser = (id, courseId, topicId) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const isStudent = yield user_model_1.User.findById(id);
    if (!isStudent) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'User not found');
    }
    const enrolledLiveClass = isStudent.enrolledLiveClass || [];
    const index = enrolledLiveClass.findIndex(enrollment => enrollment.liveCourseId.toString() === courseId);
    if (index === -1) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'Course not found');
    }
    const course = enrolledLiveClass[index];
    const topicIndex = (_a = course.topics) === null || _a === void 0 ? void 0 : _a.indexOf(topicId);
    if (typeof topicIndex !== 'undefined' && course.topics) {
        course.topics.splice(topicIndex, 1);
    }
    const updateStudent = yield user_model_1.User.findByIdAndUpdate(id, { $set: { enrolledLiveClass } }, { new: true });
    return updateStudent;
});
const updatePublishedStatus = (liveCourseId) => __awaiter(void 0, void 0, void 0, function* () {
    const liveCourse = yield liveCourse_model_1.LiveCourse.findById({ _id: liveCourseId });
    if (!liveCourse) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'LiveCourse not found');
    }
    const result = yield liveCourse_model_1.LiveCourse.findByIdAndUpdate({ _id: liveCourseId }, {
        $set: {
            published: !liveCourse.published,
        }
    }, { new: true });
    return result;
});
exports.LiveCourseService = {
    addLiveCourse,
    getSingleLiveCourse,
    getLiveCourses,
    updateLiveCourse,
    deleteLiveCourse,
    addTopicToLiveCourse,
    deleteTopicFromLiveCourse,
    addVideoToTopic,
    deleteVideoFromTopic,
    addTopicToUser,
    deleteTopicFromUser,
    updatePublishedStatus
};
