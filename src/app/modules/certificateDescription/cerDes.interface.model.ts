import { Schema, model } from 'mongoose';

export type ICertificateDescription = {
  description: string;
};

const certificateDescriptionSchema = new Schema<ICertificateDescription>({
  description: {
    type: String,
    required: true,
  },
});

export const CertificateDescription = model<ICertificateDescription>(
  'CertificateDescription',
  certificateDescriptionSchema
);
