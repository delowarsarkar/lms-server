"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PromoCodeRoutes = void 0;
const express_1 = __importDefault(require("express"));
const validateRequest_1 = __importDefault(require("../../middlewares/validateRequest"));
const promoCode_controller_1 = require("./promoCode.controller");
const promoCode_validation_1 = require("./promoCode.validation");
const router = express_1.default.Router();
router.post('/add-promocode', (0, validateRequest_1.default)(promoCode_validation_1.PromoCodeValidation.addPromoCodeZodSchema), promoCode_controller_1.PromoCodeController.addPromoCode);
router.get('/', promoCode_controller_1.PromoCodeController.getAllPromoCode);
router.get('/:courseId', promoCode_controller_1.PromoCodeController.getPromoCodeByCourseId);
router.delete('/:id', promoCode_controller_1.PromoCodeController.deletePromoCode);
exports.PromoCodeRoutes = router;
