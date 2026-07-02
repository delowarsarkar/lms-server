import { Schema, model } from 'mongoose';
import { CertificateModel, ICertificate } from './certificate.interface';

const CertificateSchema = new Schema<ICertificate, CertificateModel>(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    studentEmail: {
      type: String,
      required: true,
    },
    courseId: {
      type: Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    certificateId: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
  }
);

export const Certificate = model<ICertificate, CertificateModel>(
  'Certificate',
  CertificateSchema
);
