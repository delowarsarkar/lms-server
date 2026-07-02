"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.certificateDescriptionRoute = void 0;
const express_1 = __importDefault(require("express"));
const cerDes_controller_1 = require("./cerDes.controller");
const router = express_1.default.Router();
router.post('/add', cerDes_controller_1.certificateDescriptionController.addCertificateDescription);
router.get('/', cerDes_controller_1.certificateDescriptionController.getCertificateDescription);
router.get('/getRandomly', cerDes_controller_1.certificateDescriptionController.getRandomlyCertificateDescription);
router.delete('/:id', cerDes_controller_1.certificateDescriptionController.deleteCertificateDescription);
exports.certificateDescriptionRoute = router;
