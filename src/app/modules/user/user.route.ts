import express from 'express';
import { ENUM_USER_ROLE } from '../../../enums/user';
import auth from '../../middlewares/auth';
import validateRequest from '../../middlewares/validateRequest';
import { UserController } from './user.controller';
import { UserValidation } from './user.validation';

const router = express.Router();

router.patch('/forgot-password', UserController.forgotPassword);

router.get(
  '/:email',
  auth(
    ENUM_USER_ROLE.SUPER_ADMIN,
    ENUM_USER_ROLE.INSTRUCTOR,
    ENUM_USER_ROLE.STUDENT,
    ENUM_USER_ROLE.USER
  ),
  UserController.getSingleUser
);

router.patch(
  '/:id',
  validateRequest(UserValidation.updateUser),
  auth(
    ENUM_USER_ROLE.USER,
    ENUM_USER_ROLE.STUDENT,
    ENUM_USER_ROLE.INSTRUCTOR,
    ENUM_USER_ROLE.SUPER_ADMIN
  ),
  UserController.updateUser
);

router.delete(
  '/:id',
  auth(ENUM_USER_ROLE.SUPER_ADMIN),
  UserController.deleteUser
);

router.get(
  '/',
  auth(ENUM_USER_ROLE.SUPER_ADMIN, ENUM_USER_ROLE.INSTRUCTOR),
  UserController.getAllUser
);

router.patch(
  '/change-role/:id',
  auth(ENUM_USER_ROLE.SUPER_ADMIN),
  validateRequest(UserValidation.changeRole),
  UserController.makeUserToAdmin
);

router.patch(
  '/password-change/:id',
  auth(
    ENUM_USER_ROLE.SUPER_ADMIN,
    ENUM_USER_ROLE.INSTRUCTOR,
    ENUM_USER_ROLE.STUDENT,
    ENUM_USER_ROLE.USER
  ),
  validateRequest(UserValidation.passwordReset),
  UserController.passwordChange
);



export const UserRoutes = router;
