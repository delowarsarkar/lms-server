"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HomeBannerRouts = void 0;
const express_1 = __importDefault(require("express"));
const validateRequest_1 = __importDefault(require("../../middlewares/validateRequest"));
const homeBanner_controller_1 = require("./homeBanner.controller");
const homeBanner_validation_1 = require("./homeBanner.validation");
const router = express_1.default.Router();
router.post('/add-home-banner', (0, validateRequest_1.default)(homeBanner_validation_1.HomeBannerValidation.homeBannerValidationSchema), homeBanner_controller_1.HomeBannerController.addHomeBanner);
router.get('/', homeBanner_controller_1.HomeBannerController.getHomeBanners);
router.patch('/:id', homeBanner_controller_1.HomeBannerController.updateHomeBanner);
exports.HomeBannerRouts = router;
