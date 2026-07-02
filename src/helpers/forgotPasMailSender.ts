import httpStatus from 'http-status';
import Mailgen from 'mailgen';
import nodemailer from 'nodemailer';
import config from '../config';
import ApiError from '../errors/ApiError';

export const forgotPasMailSender = async (email: string, password: string) => {
  const configs = {
    service: 'gmail',
    auth: {
      user: config.email,
      pass: config.password,
    },
  };

  const transporter = nodemailer.createTransport(configs);
  const Mailgenerator = new Mailgen({
    theme: 'default',
    product: {
      name: 'Digital Marketing Institute BD',
      link: 'https://dminstitutebd.vercel.app/',
      logo: 'https://dminstitutebd.vercel.app/_next/image?url=https%3A%2F%2Fres.cloudinary.com%2Fdsigyjfjq%2Fimage%2Fupload%2Fc_pad%2Cb_auto%3Apredominant%2Cfl_preserve_transparency%2Fv1695654961%2Fdmibd_idqqer.jpg%3F_s%3Dpublic-apps&w=384&q=75',
    },
  });

  const emailBody = {
    body: {
      name: email,
      intro: 'Welcome to Digital Marketing Institute.',
      action: {
        instructions:
          'This is your temporary password. Please change it after login. You can change your password from your profile settings',
        button: {
          color: '#22BC66',
          fontSize: '20px',
          fontWeight: '900',
          text: password,
          link: 'https://dminstitutebd.vercel.app/login',
        },
      },
      outro: `Now login here: https://dminstitutebd.vercel.app/login`,
    },
  };
  const mail = Mailgenerator.generate(emailBody);

  const message = {
    from: config.email,
    to: email,
    subject: 'Forgot Password',
    html: mail,
  };

  try {
    await transporter.sendMail(message);
  } catch (error) {
    throw new ApiError(
      httpStatus.BAD_REQUEST,
      'Something went wrong with sending the email'
    );
  }
};
