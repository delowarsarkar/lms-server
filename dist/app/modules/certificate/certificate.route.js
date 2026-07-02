"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CertificateRoutes = void 0;
const express_1 = __importDefault(require("express"));
const certificate_controller_1 = require("./certificate.controller");
const router = express_1.default.Router();
router.get('/generate-certificate/:studentId/:courseId', certificate_controller_1.CertificateController.generateCertificate);
router.get('/check-certificate/:certificateId', certificate_controller_1.CertificateController.checkCertificate);
exports.CertificateRoutes = router;
