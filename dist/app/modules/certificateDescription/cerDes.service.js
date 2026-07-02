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
exports.certificateDescriptionService = void 0;
const cerDes_interface_model_1 = require("./cerDes.interface.model");
const addCertificateDescription = (certificateDescription) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield cerDes_interface_model_1.CertificateDescription.create(certificateDescription);
    return result;
});
const getCertificateDescription = () => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield cerDes_interface_model_1.CertificateDescription.find();
    return result;
});
const getRandomlyCertificateDescription = () => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield cerDes_interface_model_1.CertificateDescription.aggregate([
        { $sample: { size: 1 } },
    ]);
    return result;
});
const deleteCertificateDescription = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield cerDes_interface_model_1.CertificateDescription.findByIdAndDelete(id);
    return result;
});
exports.certificateDescriptionService = {
    addCertificateDescription,
    getCertificateDescription,
    getRandomlyCertificateDescription,
    deleteCertificateDescription,
};
