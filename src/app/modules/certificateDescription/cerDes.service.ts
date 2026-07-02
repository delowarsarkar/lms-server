import {
  CertificateDescription,
  ICertificateDescription,
} from './cerDes.interface.model';

const addCertificateDescription = async (
  certificateDescription: ICertificateDescription
) => {
  const result = await CertificateDescription.create(certificateDescription);

  return result;
};

const getCertificateDescription = async () => {
  const result = await CertificateDescription.find();

  return result;
};

const getRandomlyCertificateDescription = async () => {
  const result = await CertificateDescription.aggregate([
    { $sample: { size: 1 } },
  ]);

  return result;
};

const deleteCertificateDescription = async (id: string) => {
  const result = await CertificateDescription.findByIdAndDelete(id);

  return result;
};

export const certificateDescriptionService = {
  addCertificateDescription,
  getCertificateDescription,
  getRandomlyCertificateDescription,
  deleteCertificateDescription,
};
