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
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetAssignmentService = void 0;
const getAssignment_model_1 = require("./getAssignment.model");
const addGetAssignment = (data) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield getAssignment_model_1.GetAssignment.create(data);
    return result;
});
const getGetAssignmentByCourseId = (courseId) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield getAssignment_model_1.GetAssignment.find({ courseId: courseId })
        .populate('studentId')
        .populate('assignmentId')
        .populate('courseId');
    return result;
});
const getGetAssignmentByStudentId = (studentId) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield getAssignment_model_1.GetAssignment.find({ studentId: studentId })
        .populate('studentId')
        .populate('assignmentId')
        .populate('courseId');
    return result;
});
const deleteGetAssignment = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield getAssignment_model_1.GetAssignment.findByIdAndDelete(id);
    return result;
});
const updateGetAssignment = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield getAssignment_model_1.GetAssignment.findByIdAndUpdate(id, data, { new: true });
    return result;
});
exports.GetAssignmentService = {
    addGetAssignment,
    deleteGetAssignment,
    updateGetAssignment,
    getGetAssignmentByCourseId,
    getGetAssignmentByStudentId,
};
