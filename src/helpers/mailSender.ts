import httpStatus from 'http-status';
import Mailgen from 'mailgen';
import nodemailer from 'nodemailer';
import config from '../config';
import ApiError from '../errors/ApiError';

export const mailSender = async (id: string, name: string, email: string) => {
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
      name: name,
      intro:
        'Welcome to Digital Marketing Institute. We are very excited to have you on board',
      action: {
        instructions: 'To verify your account, please click here:',
        button: {
          color: '#22BC66',
          text: 'Confirm your account',
          link: `https://lms-server-sigma.vercel.app/api/v1/auth/verify/${id}`,
        },
      },
      outro: "Let's build your carrier!",
    },
  };
  const mail = Mailgenerator.generate(emailBody);

  const message = {
    from: config.email,
    to: email,
    subject: 'Verify your email',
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
