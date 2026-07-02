import bcrypt from 'bcrypt';
import httpStatus from 'http-status';
import { Secret } from 'jsonwebtoken';

import config from '../../../config';
import ApiError from '../../../errors/ApiError';
import { jwtHelpers } from '../../../helpers/jwtHelpers';
import { mailSender } from '../../../helpers/mailSender';
import { IUser } from '../user/user.interface';
import { User } from '../user/user.model';
import { ILoginUser, ILoginUserResponse } from './auth.interface';

const createUser = async (userData: IUser) => {
  const result = await User.create(userData);
  const { email, name, id, role, emailVerified } = result;

  await mailSender(id, name, email);

  return { name, email, role, emailVerified };
};

const verifyUser = async (id: string) => {
  const isUserExist = await User.findById(id);
  if (!isUserExist) {
    throw new ApiError(httpStatus.NOT_FOUND, 'User not found');
  }

  const result = await User.findByIdAndUpdate(
    id,
    {
      $set: {
        emailVerified: true,
      },
    },
    { new: true }
  );

  return result;
};

const loginUser = async (userData: ILoginUser): Promise<ILoginUserResponse> => {
  const { email: loggedEmail, password } = userData;

  const isUserExist = await User.findOne(
    { email: loggedEmail },
    { id: 1, password: 1, email: 1, role: 1, emailVerified: 1 }
  );

  if (!isUserExist) {
    throw new ApiError(httpStatus.NOT_FOUND, 'User does not exist');
  }

  if (isUserExist.password) {
    const isPasswordMatched = await bcrypt.compare(
      password,
      isUserExist.password
    );
    if (!isPasswordMatched) {
      throw new ApiError(httpStatus.UNAUTHORIZED, 'Password does not match');
    }
  }

  const { email, role, id, name } = isUserExist;

  if (isUserExist && !isUserExist.emailVerified) {
    await mailSender(id, name, email);

    throw new ApiError(
      httpStatus.UNAUTHORIZED,
      'Your email is not verified. Please check your email now for verification mail'
    );
  }

  const accessToken = jwtHelpers.createToken(
    { email, role, id },
    config.jwt.secret as Secret,
    config.jwt.expires_in as string
  );

  const refreshToken = jwtHelpers.createToken(
    { email, role, id },
    config.jwt.refresh_secret as Secret,
    config.jwt.refresh_expires_in as string
  );

  return {
    accessToken,
    refreshToken,
  };
};

// name , email, verified
const providerSignup = async (userData: Partial<IUser>) => {
  const isUserExist = await User.findOne(
    { email: userData.email },
    { id: 1, email: 1, role: 1 }
  );

  if (!isUserExist) {
    const result = await User.create(userData);

    const { email, role, id } = result;

    const accessToken = jwtHelpers.createToken(
      { email, role, id },
      config.jwt.secret as Secret,
      config.jwt.expires_in as string
    );

    // const refreshToken = jwtHelpers.createToken(
    //   { email, role, id },
    //   config.jwt.refresh_secret as Secret,
    //   config.jwt.refresh_expires_in as string
    // );

    return {
      accessToken
    };
  }

  const { email, role, id } = isUserExist;

  const accessToken = jwtHelpers.createToken(
    { email, role, id },
    config.jwt.secret as Secret,
    config.jwt.expires_in as string
  );

  // const refreshToken = jwtHelpers.createToken(
  //   { email, role, id },
  //   config.jwt.refresh_secret as Secret,
  //   config.jwt.refresh_expires_in as string
  // );

  return {
    accessToken
  };
};

export const AuthService = {
  createUser,
  loginUser,
  providerSignup,
  verifyUser,
};
