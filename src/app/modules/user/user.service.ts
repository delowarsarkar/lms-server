import bcrypt from 'bcrypt';
import httpStatus from 'http-status';
import config from '../../../config';
import ApiError from '../../../errors/ApiError';
import { IPasswordChange, IUser, UserToAdmin } from './user.interface';
import { User } from './user.model';
import { forgotPasMailSender } from '../../../helpers/forgotPasMailSender';

const getAllUser = async (): Promise<IUser[]> => {
  const result = await User.find();
  return result;
};

const getSingleUser = async (
  email: string,
  role: string,
  loggedEmail: string
): Promise<IUser> => {
  // console.log(email, role);

  const result = await User.findOne({ email: loggedEmail });

  if (!result) {
    throw new ApiError(httpStatus.NOT_FOUND, 'User does not exist.');
  }

  if (role === 'user' || role === 'student') {
    if (result?.email !== email) {
      throw new ApiError(httpStatus.UNAUTHORIZED, 'You are not authorized.');
    }
  }

  return result;
};

const updateUser = async (
  email: string,
  id: string,
  data: Partial<IUser>
): Promise<IUser | null> => {
  const isUserExist = await User.findById(id);

  if (!isUserExist) {
    throw new ApiError(httpStatus.NOT_FOUND, 'User does not exist.');
  }

  if (isUserExist?.email !== email) {
    throw new ApiError(httpStatus.UNAUTHORIZED, 'You are not authorized.');
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars, no-unused-vars
  const { password, role, ...others } = data;

  const result = await User.findByIdAndUpdate(id, others, {
    new: true,
  });

  return result;
};

const deleteUser = async (id: string): Promise<IUser | null> => {
  const result = await User.findByIdAndDelete(id);

  return result;
};

const makeUserToAdmin = async (
  superAdminrole: string,
  id: string,
  data: UserToAdmin
): Promise<IUser | null> => {
  const isUserExist = await User.findById(id);

  if (!isUserExist) {
    throw new ApiError(httpStatus.NOT_FOUND, 'User does not exist.');
  }

  if (superAdminrole !== 'super_admin') {
    throw new ApiError(httpStatus.UNAUTHORIZED, 'You are not authorized.');
  }

  const result = await User.findByIdAndUpdate(id, data, {
    new: true,
  });

  return result;
};

const passwordChange = async (id: string, data: IPasswordChange) => {
  const { oldPassword, newPassword } = data;

  const isUserExist = await User.findById(id, { password: 1 });

  if (!isUserExist) {
    throw new ApiError(httpStatus.NOT_FOUND, 'User does not exist.');
  }

  if(isUserExist?.password === undefined) {
    throw new ApiError(httpStatus.UNAUTHORIZED, 'You are not authorized.');
  }

  const isPasswordMatched = await bcrypt.compare(
    oldPassword,
    isUserExist?.password
  );

  // console.log(isPasswordMatched);

  if (!isPasswordMatched) {
    throw new ApiError(httpStatus.UNAUTHORIZED, 'Password does not match.');
  }

  const hashedPassword = await bcrypt.hash(
    newPassword,
    Number(config.bycrypt_salt_rounds)
  );

  const res = await User.findByIdAndUpdate(id, {
    $set: { password: hashedPassword },
  });
  return res;
};

const forgotPassword = async (email: string) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new ApiError(httpStatus.NOT_FOUND, 'User does not exist.');
  }

  const newPassword = Math.random().toString(36).slice(-8);
  
  await forgotPasMailSender(email, newPassword);

  const hashedPassword = await bcrypt.hash(
    newPassword,
    Number(config.bycrypt_salt_rounds)
  );
  
  await User.findOneAndUpdate({ email }, {
    $set: { password: hashedPassword },
  });

}

export const UserService = {
  getAllUser,
  getSingleUser,
  updateUser,
  deleteUser,
  makeUserToAdmin,
  passwordChange,
  forgotPassword
};
