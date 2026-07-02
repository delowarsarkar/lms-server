import express from 'express';
import { certificateDescriptionController } from './cerDes.controller';

const router = express.Router();

router.post('/add', certificateDescriptionController.addCertificateDescription);

router.get('/', certificateDescriptionController.getCertificateDescription);

router.get('/getRandomly', certificateDescriptionController.getRandomlyCertificateDescription);

router.delete('/:id', certificateDescriptionController.deleteCertificateDescription);

export const certificateDescriptionRoute = router;