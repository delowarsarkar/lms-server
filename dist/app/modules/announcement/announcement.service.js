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
exports.AnnouncementService = void 0;
const http_status_1 = __importDefault(require("http-status"));
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const user_model_1 = require("../user/user.model");
const announcement_model_1 = require("./announcement.model");
const createAnnouncement = (data) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield announcement_model_1.Announcement.create(data);
    return result;
});
const updateAnnouncement = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield announcement_model_1.Announcement.findByIdAndUpdate(id, data, { new: true });
    return result;
});
const deleteAnnouncement = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield announcement_model_1.Announcement.findByIdAndDelete(id);
    return result;
});
const getSingleAnnouncement = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield announcement_model_1.Announcement.findById(id);
    return result;
});
const getAllAnnouncement = () => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield announcement_model_1.Announcement.find();
    return result;
});
const getAnnouncementByStudentId = (studentId) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const findUser = yield user_model_1.User.findById(studentId);
    if (!(findUser === null || findUser === void 0 ? void 0 : findUser.enrolledCourses)) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'This user hasn not bought any course yet');
    }
    const announcements = [];
    for (let i = 0; i < ((_a = findUser === null || findUser === void 0 ? void 0 : findUser.enrolledCourses) === null || _a === void 0 ? void 0 : _a.length); i++) {
        const announcement = yield announcement_model_1.Announcement.find({
            courseId: (_b = findUser === null || findUser === void 0 ? void 0 : findUser.enrolledCourses[i]) === null || _b === void 0 ? void 0 : _b.courseId,
        });
        announcements.push(...announcement);
    }
    // console.log(announcements);
    return announcements;
});
exports.AnnouncementService = {
    createAnnouncement,
    updateAnnouncement,
    deleteAnnouncement,
    getSingleAnnouncement,
    getAllAnnouncement,
    getAnnouncementByStudentId,
};
