"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.forgotPasMailSender = void 0;
const http_status_1 = __importDefault(require("http-status"));
const mailgen_1 = __importDefault(require("mailgen"));
const nodemailer_1 = __importDefault(require("nodemailer"));
const config_1 = __importDefault(require("../config"));
const ApiError_1 = __importDefault(require("../errors/ApiError"));
const forgotPasMailSender = (email, password) => __awaiter(void 0, void 0, void 0, function* () {
    const configs = {
        service: 'gmail',
        auth: {
            user: config_1.default.email,
            pass: config_1.default.password,
        },
    };
    const transporter = nodemailer_1.default.createTransport(configs);
    const Mailgenerator = new mailgen_1.default({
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
                instructions: 'This is your temporary password. Please change it after login. You can change your password from your profile settings',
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
        from: config_1.default.email,
        to: email,
        subject: 'Forgot Password',
        html: mail,
    };
    try {
        yield transporter.sendMail(message);
    }
    catch (error) {
        throw new ApiError_1.default(http_status_1.default.BAD_REQUEST, 'Something went wrong with sending the email');
    }
});
exports.forgotPasMailSender = forgotPasMailSender;
