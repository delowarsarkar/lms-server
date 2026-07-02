"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const announcement_route_1 = require("../modules/announcement/announcement.route");
const assignment_route_1 = require("../modules/assignment/assignment.route");
const assignmentResult_route_1 = require("../modules/assignmentResult/assignmentResult.route");
const auth_route_1 = require("../modules/auth/auth.route");
const certificate_route_1 = require("../modules/certificate/certificate.route");
const cerDes_route_1 = require("../modules/certificateDescription/cerDes.route");
const course_route_1 = require("../modules/course/course.route");
const courseQuiz_route_1 = require("../modules/courseQuiz/courseQuiz.route");
const courseReview_route_1 = require("../modules/courseReview/courseReview.route");
const homeBanner_route_1 = require("../modules/homeBanner/homeBanner.route");
const liveClassPayment_route_1 = require("../modules/liveClassPayment/liveClassPayment.route");
const liveCourse_route_1 = require("../modules/liveCourse/liveCourse.route");
const manualPayment_route_1 = require("../modules/manualPayment/manualPayment.route");
const order_route_1 = require("../modules/paymentOrder/order.route");
const promoCode_route_1 = require("../modules/promoCode/promoCode.route");
const quizResult_route_1 = require("../modules/quizResult/quizResult.route");
const getAssignment_route_1 = require("../modules/submitAssignment/getAssignment.route");
const user_route_1 = require("../modules/user/user.route");
const webFeedback_route_1 = require("../modules/websiteFeedback/webFeedback.route");
const router = express_1.default.Router();
const moduleRoutes = [
    // ... routes
    {
        path: '/auth',
        routes: auth_route_1.AuthRoutes,
    },
    {
        path: '/users',
        routes: user_route_1.UserRoutes,
    },
    {
        path: '/courses',
        routes: course_route_1.CourseRoutes,
    },
    {
        path: '/certificates',
        routes: certificate_route_1.CertificateRoutes,
    },
    {
        path: '/certificate-descriptions',
        routes: cerDes_route_1.certificateDescriptionRoute,
    },
    {
        path: '/quizzes',
        routes: courseQuiz_route_1.QuizRoutes,
    },
    {
        path: '/reviews',
        routes: courseReview_route_1.CourseReviewRoutes,
    },
    {
        path: '/orders',
        routes: order_route_1.OrderRoutes,
    },
    {
        path: '/assignments',
        routes: assignment_route_1.AssignmentRoutes,
    },
    {
        path: '/get-assignments',
        routes: getAssignment_route_1.GetAssignmentRoute,
    },
    {
        path: '/announcements',
        routes: announcement_route_1.AnnouncementRoutes,
    },
    {
        path: '/web-feedbacks',
        routes: webFeedback_route_1.WebFeedbackRoutes,
    },
    {
        path: '/home-banners',
        routes: homeBanner_route_1.HomeBannerRouts,
    },
    {
        path: '/promocodes',
        routes: promoCode_route_1.PromoCodeRoutes,
    },
    {
        path: '/live-courses',
        routes: liveCourse_route_1.LiveCourseRoutes,
    },
    {
        path: '/quiz-results',
        routes: quizResult_route_1.QuizResultRoutes,
    },
    {
        path: '/live-class-payments',
        routes: liveClassPayment_route_1.LiveClassPaymentRoutes,
    },
    {
        path: '/assignment-results',
        routes: assignmentResult_route_1.AssignmentResultRoutes,
    },
    {
        path: '/manual-payment',
        routes: manualPayment_route_1.ManualPaymentRoute,
    }
];
moduleRoutes.forEach(route => router.use(route.path, route.routes));
exports.default = router;
