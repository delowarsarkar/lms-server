import express from 'express';
import validateRequest from '../../middlewares/validateRequest';
import { HomeBannerController } from './homeBanner.controller';
import { HomeBannerValidation } from './homeBanner.validation';

const router = express.Router();

router.post(
  '/add-home-banner',
  validateRequest(HomeBannerValidation.homeBannerValidationSchema),
  HomeBannerController.addHomeBanner
);

router.get('/', HomeBannerController.getHomeBanners);

router.patch(
  '/:id',
  HomeBannerController.updateHomeBanner
);

export const HomeBannerRouts = router;
