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
exports.CourseService = void 0;
const http_status_1 = __importDefault(require("http-status"));
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const paginationHelper_1 = require("../../../helpers/paginationHelper");
const user_model_1 = require("../user/user.model");
const course_constant_1 = require("./course.constant");
const course_model_1 = require("./course.model");
const addCourse = (courseData) => __awaiter(void 0, void 0, void 0, function* () {
    const result = (yield course_model_1.Course.create(courseData)).populate('instructor');
    return result;
});
const getSingleCourse = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield course_model_1.Course.findById({ _id: id }).populate('instructor');
    if (!result) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'Course does not exist');
    }
    return result;
});
const getAllCourse = (filters, paginationOptions) => __awaiter(void 0, void 0, void 0, function* () {
    const { limit, page, skip, sortBy, sortOrder } = paginationHelper_1.paginationHelpers.calculatePagination(paginationOptions);
    const { searchTerm, rating: ratingData } = filters, filtersData = __rest(filters, ["searchTerm", "rating"]);
    const andConditions = [];
    console.log(ratingData);
    if (ratingData) {
        const minRating = parseFloat(ratingData);
        const maxRating = parseInt(ratingData) + 1;
        andConditions.push({
            'rating.total_rating': { $gte: minRating, $lt: maxRating },
        });
    }
    //  partial match
    if (searchTerm) {
        andConditions.push({
            $or: course_constant_1.courseSearchableFields.map(field => ({
                [field]: {
                    $regex: searchTerm,
                    $options: 'i',
                },
            })),
        });
    }
    if (Object.keys(filtersData).length) {
        andConditions.push({
            $and: Object.entries(filtersData).map(([field, value]) => ({
                [field]: value,
            })),
        });
    }
    const sortConditions = {};
    if (sortBy && sortOrder) {
        if (sortOrder === 'asc' || sortOrder === 'desc') {
            sortConditions[sortBy] = sortOrder;
        }
    }
    // console.log(sortBy);
    // console.log(andConditions);
    const whereConditions = andConditions.length > 0 ? { $and: andConditions } : {};
    const result = yield course_model_1.Course.find(whereConditions)
        .populate('instructor')
        .sort(sortConditions)
        .skip(skip)
        .limit(limit);
    const total = yield course_model_1.Course.countDocuments(whereConditions);
    return {
        meta: {
            page,
            limit,
            total,
        },
        data: result,
    };
});
const updateCourse = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const isBookExist = yield course_model_1.Course.findOne({ _id: id });
    if (!isBookExist) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'Book does not exist');
    }
    const result = yield course_model_1.Course.findOneAndUpdate({ _id: id }, payload, {
        new: true,
    });
    return result;
});
const deleteCourse = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield course_model_1.Course.findOneAndDelete({ _id: id });
    return result;
});
// lesson ------------
const addLesson = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const isCourseExit = yield course_model_1.Course.findById(id);
    if (!isCourseExit) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'Course not found');
    }
    const result = yield course_model_1.Course.findOneAndUpdate({ _id: id }, { $push: { lessons: payload } }, { new: true });
    return result;
});
const deleteLesson = (id, lessonId) => __awaiter(void 0, void 0, void 0, function* () {
    const isCourseExit = yield course_model_1.Course.findById(id);
    if (!isCourseExit) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'Course not found');
    }
    const result = yield course_model_1.Course.findOneAndUpdate({ _id: id }, { $pull: { lessons: { _id: lessonId } } }, { new: true });
    return result;
});
const courseCompleted = (userId, id) => __awaiter(void 0, void 0, void 0, function* () {
    const isCourseExit = yield course_model_1.Course.findById(id);
    if (!isCourseExit) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'Course not found');
    }
    const result = yield user_model_1.User.findByIdAndUpdate({ _id: userId }, { $push: { completedCourses: { course: id } } }, { new: true }).populate('completedCourses.course');
    return result;
});
exports.CourseService = {
    addCourse,
    getSingleCourse,
    getAllCourse,
    updateCourse,
    deleteCourse,
    addLesson,
    deleteLesson,
    courseCompleted
};
