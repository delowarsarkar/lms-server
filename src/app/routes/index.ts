import express from 'express';
import { AnnouncementRoutes } from '../modules/announcement/announcement.route';
import { AssignmentRoutes } from '../modules/assignment/assignment.route';
import { AssignmentResultRoutes } from '../modules/assignmentResult/assignmentResult.route';
import { AuthRoutes } from '../modules/auth/auth.route';
import { CertificateRoutes } from '../modules/certificate/certificate.route';
import { certificateDescriptionRoute } from '../modules/certificateDescription/cerDes.route';
import { CourseRoutes } from '../modules/course/course.route';
import { QuizRoutes } from '../modules/courseQuiz/courseQuiz.route';
import { CourseReviewRoutes } from '../modules/courseReview/courseReview.route';
import { HomeBannerRouts } from '../modules/homeBanner/homeBanner.route';
import { LiveClassPaymentRoutes } from '../modules/liveClassPayment/liveClassPayment.route';
import { LiveCourseRoutes } from '../modules/liveCourse/liveCourse.route';
import { ManualPaymentRoute } from '../modules/manualPayment/manualPayment.route';
import { OrderRoutes } from '../modules/paymentOrder/order.route';
import { PromoCodeRoutes } from '../modules/promoCode/promoCode.route';
import { QuizResultRoutes } from '../modules/quizResult/quizResult.route';
import { GetAssignmentRoute } from '../modules/submitAssignment/getAssignment.route';
import { UserRoutes } from '../modules/user/user.route';
import { WebFeedbackRoutes } from '../modules/websiteFeedback/webFeedback.route';

const router = express.Router();

const moduleRoutes = [
  // ... routes
  {
    path: '/auth',
    routes: AuthRoutes,
  },
  {
    path: '/users',
    routes: UserRoutes,
  },
  {
    path: '/courses',
    routes: CourseRoutes,
  },
  {
    path: '/certificates',
    routes: CertificateRoutes,
  },
  {
    path: '/certificate-descriptions',
    routes: certificateDescriptionRoute,
  },
  {
    path: '/quizzes',
    routes: QuizRoutes,
  },
  {
    path: '/reviews',
    routes: CourseReviewRoutes,
  },
  {
    path: '/orders',
    routes: OrderRoutes,
  },
  {
    path: '/assignments',
    routes: AssignmentRoutes,
  },
  {
    path: '/get-assignments',
    routes: GetAssignmentRoute,
  },
  {
    path: '/announcements',
    routes: AnnouncementRoutes,
  },
  {
    path: '/web-feedbacks',
    routes: WebFeedbackRoutes,
  },
  {
    path: '/home-banners',
    routes: HomeBannerRouts,
  },
  {
    path: '/promocodes',
    routes: PromoCodeRoutes,
  },
  {
    path: '/live-courses',
    routes: LiveCourseRoutes,
  },
  {
    path: '/quiz-results',
    routes: QuizResultRoutes,
  },
  {
    path: '/live-class-payments',
    routes: LiveClassPaymentRoutes,
  },
  {
    path: '/assignment-results',
    routes: AssignmentResultRoutes,
  },
  {
    path: '/manual-payment',
    routes: ManualPaymentRoute,
  }
];

moduleRoutes.forEach(route => router.use(route.path, route.routes));
export default router;
