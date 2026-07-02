import express from 'express';
import validateRequest from '../../middlewares/validateRequest';
import { AuthController } from './auth.controller';
import { AuthValidation } from './auth.validation';

const router = express.Router();

router.post(
  '/signup',
  validateRequest(AuthValidation.createUserZodSchema),
  AuthController.createUser
);

router.post(
  '/login',
  validateRequest(AuthValidation.loginUserZodSchema),
  AuthController.loginUser
);

router.post(
  '/provider-signup',
  validateRequest(AuthValidation.providerSignupZodSchema),
  AuthController.providerSignup
);

router.get('/verify/:id', AuthController.verifyUser);

export const AuthRoutes = router;
