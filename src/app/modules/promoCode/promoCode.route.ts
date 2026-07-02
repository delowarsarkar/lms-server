import express from 'express';
import validateRequest from '../../middlewares/validateRequest';
import { PromoCodeController } from './promoCode.controller';
import { PromoCodeValidation } from './promoCode.validation';

const router = express.Router();

router.post(
  '/add-promocode',
  validateRequest(PromoCodeValidation.addPromoCodeZodSchema),
  PromoCodeController.addPromoCode
);

router.get('/', PromoCodeController.getAllPromoCode);

router.get('/:courseId', PromoCodeController.getPromoCodeByCourseId);

router.delete(
  '/:id',
  PromoCodeController.deletePromoCode
);

export const PromoCodeRoutes = router;
