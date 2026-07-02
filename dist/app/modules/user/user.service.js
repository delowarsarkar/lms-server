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
exports.UserService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const http_status_1 = __importDefault(require("http-status"));
const config_1 = __importDefault(require("../../../config"));
const ApiError_1 = __importDefault(require("../../../errors/ApiError"));
const user_model_1 = require("./user.model");
const forgotPasMailSender_1 = require("../../../helpers/forgotPasMailSender");
const getAllUser = () => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield user_model_1.User.find();
    return result;
});
const getSingleUser = (email, role, loggedEmail) => __awaiter(void 0, void 0, void 0, function* () {
    // console.log(email, role);
    const result = yield user_model_1.User.findOne({ email: loggedEmail });
    if (!result) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'User does not exist.');
    }
    if (role === 'user' || role === 'student') {
        if ((result === null || result === void 0 ? void 0 : result.email) !== email) {
            throw new ApiError_1.default(http_status_1.default.UNAUTHORIZED, 'You are not authorized.');
        }
    }
    return result;
});
const updateUser = (email, id, data) => __awaiter(void 0, void 0, void 0, function* () {
    const isUserExist = yield user_model_1.User.findById(id);
    if (!isUserExist) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'User does not exist.');
    }
    if ((isUserExist === null || isUserExist === void 0 ? void 0 : isUserExist.email) !== email) {
        throw new ApiError_1.default(http_status_1.default.UNAUTHORIZED, 'You are not authorized.');
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars, no-unused-vars
    const { password, role } = data, others = __rest(data, ["password", "role"]);
    const result = yield user_model_1.User.findByIdAndUpdate(id, others, {
        new: true,
    });
    return result;
});
const deleteUser = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield user_model_1.User.findByIdAndDelete(id);
    return result;
});
const makeUserToAdmin = (superAdminrole, id, data) => __awaiter(void 0, void 0, void 0, function* () {
    const isUserExist = yield user_model_1.User.findById(id);
    if (!isUserExist) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'User does not exist.');
    }
    if (superAdminrole !== 'super_admin') {
        throw new ApiError_1.default(http_status_1.default.UNAUTHORIZED, 'You are not authorized.');
    }
    const result = yield user_model_1.User.findByIdAndUpdate(id, data, {
        new: true,
    });
    return result;
});
const passwordChange = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    const { oldPassword, newPassword } = data;
    const isUserExist = yield user_model_1.User.findById(id, { password: 1 });
    if (!isUserExist) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'User does not exist.');
    }
    if ((isUserExist === null || isUserExist === void 0 ? void 0 : isUserExist.password) === undefined) {
        throw new ApiError_1.default(http_status_1.default.UNAUTHORIZED, 'You are not authorized.');
    }
    const isPasswordMatched = yield bcrypt_1.default.compare(oldPassword, isUserExist === null || isUserExist === void 0 ? void 0 : isUserExist.password);
    // console.log(isPasswordMatched);
    if (!isPasswordMatched) {
        throw new ApiError_1.default(http_status_1.default.UNAUTHORIZED, 'Password does not match.');
    }
    const hashedPassword = yield bcrypt_1.default.hash(newPassword, Number(config_1.default.bycrypt_salt_rounds));
    const res = yield user_model_1.User.findByIdAndUpdate(id, {
        $set: { password: hashedPassword },
    });
    return res;
});
const forgotPassword = (email) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield user_model_1.User.findOne({ email });
    if (!user) {
        throw new ApiError_1.default(http_status_1.default.NOT_FOUND, 'User does not exist.');
    }
    const newPassword = Math.random().toString(36).slice(-8);
    yield (0, forgotPasMailSender_1.forgotPasMailSender)(email, newPassword);
    const hashedPassword = yield bcrypt_1.default.hash(newPassword, Number(config_1.default.bycrypt_salt_rounds));
    yield user_model_1.User.findOneAndUpdate({ email }, {
        $set: { password: hashedPassword },
    });
});
exports.UserService = {
    getAllUser,
    getSingleUser,
    updateUser,
    deleteUser,
    makeUserToAdmin,
    passwordChange,
    forgotPassword
};
