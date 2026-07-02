"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnnouncementRoutes = void 0;
const express_1 = __importDefault(require("express"));
const announcement_controller_1 = require("./announcement.controller");
const router = express_1.default.Router();
router.post('/create-announcement', announcement_controller_1.AnnouncementController.createAnnouncement);
router.patch('/update-announcement/:id', announcement_controller_1.AnnouncementController.updateAnnouncement);
router.delete('/delete-announcement/:id', announcement_controller_1.AnnouncementController.deleteAnnouncement);
router.get('/:id', announcement_controller_1.AnnouncementController.getSingleAnnouncement);
router.get('/', announcement_controller_1.AnnouncementController.getAllAnnouncement);
router.get('/student/:studentId', announcement_controller_1.AnnouncementController.getAnnouncementByStudentId);
exports.AnnouncementRoutes = router;
