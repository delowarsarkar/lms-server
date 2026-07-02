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
exports.QuizService = void 0;
const http_status_1 = __importDefault(require("http-status"));
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const courseQuiz_model_1 = require("./courseQuiz.model");
const addQuiz = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const { courseId } = payload;
    const isExist = yield courseQuiz_model_1.Quizzes.findOne({ courseId });
    if (isExist) {
        const quizzes = payload.quizzes || [];
        const totalQuizzes = [...((isExist === null || isExist === void 0 ? void 0 : isExist.quizzes) || []), ...quizzes];
        const updatedResult = yield courseQuiz_model_1.Quizzes.updateOne({ courseId }, {
            $set: {
                quizzes: totalQuizzes,
            },
        }, { new: true });
        if ((updatedResult === null || updatedResult === void 0 ? void 0 : updatedResult.modifiedCount) > 0) {
            return yield courseQuiz_model_1.Quizzes.findOne({ courseId });
        }
        else {
            return isExist || null;
        }
    }
    const result = yield courseQuiz_model_1.Quizzes.create(payload);
    return result;
});
const getAllQuiz = () => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield courseQuiz_model_1.Quizzes.find();
    return result;
});
const getSingleQuiz = (courseId) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield courseQuiz_model_1.Quizzes.findOne({ courseId });
    return result;
});
const updateQuiz = (courseId, quizIdToUpdate, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const quiz = yield courseQuiz_model_1.Quizzes.findOne({
        courseId: courseId,
        'quizzes._id': quizIdToUpdate,
    });
    if (!quiz) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'This course has no quizzes');
    }
    const result = yield courseQuiz_model_1.Quizzes.updateOne({ courseId, 'quizzes._id': quizIdToUpdate }, {
        $set: {
            'quizzes.$.question': payload.question,
            'quizzes.$.options': payload.options,
            'quizzes.$.correctAns': payload.correctAns,
        },
    });
    if (result.modifiedCount === 0) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'Course not found or no modifications were made');
    }
    else {
        return yield courseQuiz_model_1.Quizzes.findOne({ courseId });
    }
});
const deleteQuiz = (courseId, quizIdToDelete) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield courseQuiz_model_1.Quizzes.updateOne({ courseId }, { $pull: { quizzes: { _id: quizIdToDelete } } });
    if (result.modifiedCount === 0) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'Quiz not found.');
    }
    else {
        return yield courseQuiz_model_1.Quizzes.findOne({ courseId });
    }
});
exports.QuizService = {
    addQuiz,
    getAllQuiz,
    updateQuiz,
    deleteQuiz,
    getSingleQuiz,
};
