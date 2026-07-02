import express from 'express';
import { CertificateController } from './certificate.controller';

const router = express.Router();

router.get(
  '/generate-certificate/:studentId/:courseId',
  CertificateController.generateCertificate
);

router.get(
  '/check-certificate/:certificateId',
  CertificateController.checkCertificate
);

export const CertificateRoutes = router;
