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
exports.LiveCourseController = void 0;
const http_status_1 = __importDefault(require("http-status"));
const catchAsync_1 = __importDefault(require("../../../shared/catchAsync"));
const sendResponse_1 = __importDefault(require("../../../shared/sendResponse"));
const liveCourse_service_1 = require("./liveCourse.service");
const addLiveCourse = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const data = req.body;
    const result = yield liveCourse_service_1.LiveCourseService.addLiveCourse(data);
    (0, sendResponse_1.default)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: 'Live Course added successfully!',
        data: result,
    });
}));
const getSingleLiveCourse = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const result = yield liveCourse_service_1.LiveCourseService.getSingleLiveCourse(id);
    (0, sendResponse_1.default)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: 'Live Course fetched successfully!',
        data: result,
    });
}));
const getLiveCourses = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield liveCourse_service_1.LiveCourseService.getLiveCourses();
    (0, sendResponse_1.default)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: 'Live Courses fetched successfully!',
        data: result,
    });
}));
const updateLiveCourse = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const data = req.body;
    const result = yield liveCourse_service_1.LiveCourseService.updateLiveCourse(id, data);
    (0, sendResponse_1.default)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: 'Live Course updated successfully!',
        data: result,
    });
}));
const deleteLiveCourse = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const result = yield liveCourse_service_1.LiveCourseService.deleteLiveCourse(id);
    (0, sendResponse_1.default)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: 'Live Course deleted successfully!',
        data: result,
    });
}));
const addTopicToLiveCourse = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { liveCourseId } = req.params;
    const data = req.body;
    const result = yield liveCourse_service_1.LiveCourseService.addTopicToLiveCourse(liveCourseId, data);
    (0, sendResponse_1.default)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: 'Topic added to Live Course successfully!',
        data: result,
    });
}));
const deleteTopicFromLiveCourse = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { liveCourseId, topicId } = req.params;
    const result = yield liveCourse_service_1.LiveCourseService.deleteTopicFromLiveCourse(liveCourseId, topicId);
    (0, sendResponse_1.default)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: 'Topic deleted from Live Course successfully!',
        data: result,
    });
}));
const addVideoToTopic = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { liveCourseId, topicId } = req.params;
    const data = req.body;
    const result = yield liveCourse_service_1.LiveCourseService.addVideoToTopic(liveCourseId, topicId, data);
    (0, sendResponse_1.default)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: 'Video added to topic successfully!',
        data: result,
    });
}));
const deleteVideoFromTopic = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { liveCourseId, topicId, videoId } = req.params;
    const result = yield liveCourse_service_1.LiveCourseService.deleteVideoFromTopic(liveCourseId, topicId, videoId);
    (0, sendResponse_1.default)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: 'Video deleted from topic successfully!',
        data: result,
    });
}));
const addTopicToUser = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { userId, liveCourseId, topicId } = req.params;
    const result = yield liveCourse_service_1.LiveCourseService.addTopicToUser(userId, liveCourseId, topicId);
    (0, sendResponse_1.default)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: 'Topic added to user successfully!',
        data: result,
    });
}));
const deleteTopicFromUser = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { userId, liveCourseId, topicId } = req.params;
    const result = yield liveCourse_service_1.LiveCourseService.deleteTopicFromUser(userId, liveCourseId, topicId);
    (0, sendResponse_1.default)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: 'Topic deleted from user successfully!',
        data: result,
    });
}));
const updatePublishedStatus = (0, catchAsync_1.default)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const result = yield liveCourse_service_1.LiveCourseService.updatePublishedStatus(id);
    (0, sendResponse_1.default)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: 'Live Course updated successfully!',
        data: result,
    });
}));
exports.LiveCourseController = {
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
