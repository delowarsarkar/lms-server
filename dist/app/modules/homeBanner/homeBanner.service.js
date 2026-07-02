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
exports.HomeBannerService = void 0;
const homeBanner_model_1 = require("./homeBanner.model");
const addHomeBanner = (data) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield homeBanner_model_1.HomeBanner.create(data);
    return result;
});
const getHomeBanners = () => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield homeBanner_model_1.HomeBanner.find({});
    return result;
});
const updateHomeBanner = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield homeBanner_model_1.HomeBanner.findByIdAndUpdate(id, data, { new: true });
    return result;
});
exports.HomeBannerService = {
    addHomeBanner,
    getHomeBanners,
    updateHomeBanner,
};
