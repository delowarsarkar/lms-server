import { Request, RequestHandler, Response } from 'express';
import httpStatus from 'http-status';
import config from '../../../config';
import catchAsync from '../../../shared/catchAsync';
import sendResponse from '../../../shared/sendResponse';
import { ILoginUserResponse } from './auth.interface';
import { AuthService } from './auth.service';

const createUser: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const userData = req.body;
    const result = await AuthService.createUser(userData);

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Check Your Email Account for verification mail!',
      data: result,
    });
  }
);

const verifyUser: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const id = req.params.id;
    await AuthService.verifyUser(id);

    const text = 'Thank you, Now you are good to go!';
    const link = 'https://dminstitutebd.vercel.app/login';
    const linkText = 'Click here to go to the login page';
    const htmlResponse = `
    <html>
      <head>
        <style>
          body {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
          }
          .btn {
            background-color: red;
            color: white;
            padding: 10px 20px;
            border: none;
            cursor: pointer;
            text-decoration: none;
            font-size: 18px;
            border-radius: 5px;
          }
        </style>
      </head>
      <body>
      <div>
      <p>${text}</p>
      <a href="${link}" class="btn">${linkText}</a>
      </div>
      </body>
    </html>
  `;

    res.send(htmlResponse);
  }
);

const loginUser: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const userData = req.body;
    const result = await AuthService.loginUser(userData);

    // set refreshToken into cookie
    const { refreshToken, ...others } = result;
    const cookieOptions = {
      secure: config.env === 'production',
      httpOnly: true,
    };

    res.cookie('refreshToken', refreshToken, cookieOptions);

    sendResponse<ILoginUserResponse>(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'User logged in successfully!',
      data: others,
    });
  }
);

const providerSignup: RequestHandler = catchAsync(
  async (req: Request, res: Response) => {
    const userData = req.body;
    const result = await AuthService.providerSignup(userData);

    // set refreshToken into cookie
    // const { refreshToken, ...others } = result;
    // const cookieOptions = {
    //   secure: config.env === 'production',
    //   httpOnly: true,
    // };

    // res.cookie('refreshToken', refreshToken, cookieOptions);

    sendResponse<ILoginUserResponse>(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'User logged in successfully!',
      data: result,
    });
  }
);

export const AuthController = {
  createUser,
  loginUser,
  providerSignup,
  verifyUser,
};
