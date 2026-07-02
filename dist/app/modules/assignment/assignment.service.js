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
exports.AssignmentService = void 0;
const http_status_1 = __importDefault(require("http-status"));
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const order_model_1 = require("../paymentOrder/order.model");
const assignment_model_1 = require("./assignment.model");
const createAssignment = (data) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield assignment_model_1.Assignment.create(data);
    return result;
});
const updateAssignment = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield assignment_model_1.Assignment.findByIdAndUpdate(id, data, { new: true });
    return result;
});
const deleteAssignment = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield assignment_model_1.Assignment.findByIdAndDelete(id);
    return result;
});
const getSingleAssignment = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield assignment_model_1.Assignment.findById(id);
    return result;
});
const getAllAssignments = () => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield assignment_model_1.Assignment.find();
    return result;
});
const getAssignmentByStudentId = (studentId) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const inOrder = yield order_model_1.Orders.find({ studentId }, { courseId: 1, _id: 0 });
    // console.log(inOrder);
    if (!inOrder.length || inOrder.length === 0) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'This user hasn not bought any course yet');
    }
    const AssignmentstsByCourseID = [];
    for (let i = 0; i < inOrder.length; i++) {
        const courseId = (_a = inOrder[i]) === null || _a === void 0 ? void 0 : _a.courseId.toString();
        // console.log(courseId , i);
        const assignment = yield assignment_model_1.Assignment.findOne({ courseId: courseId }).populate('courseId');
        if (assignment) {
            AssignmentstsByCourseID.push(assignment);
        }
    }
    // console.log(AssignmentstsByCourseID);
    return AssignmentstsByCourseID;
});
exports.AssignmentService = {
    createAssignment,
    updateAssignment,
    deleteAssignment,
    getSingleAssignment,
    getAllAssignments,
    getAssignmentByStudentId,
};
