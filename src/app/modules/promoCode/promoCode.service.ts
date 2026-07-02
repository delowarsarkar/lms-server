import { IPromoCode } from './promoCode.interface';
import { PromoCode } from './promoCode.model';

const addPromoCode = async (data: IPromoCode): Promise<IPromoCode> => {
  const result = await PromoCode.create(data);

  return result;
};

const getAllPromoCode = async (): Promise<IPromoCode[]> => {
  const result = await PromoCode.find({}).populate('courseId');

  return result;
};

const getPromoCodeByCourseId = async (
  courseId: string
): Promise<IPromoCode | null> => {
  const result = await PromoCode.findOne({ courseId }).populate('courseId');

  return result;
};

const deletePromoCode = async (id: string): Promise<IPromoCode | null> => {
  const result = await PromoCode.findByIdAndDelete(id);

  return result;
};

export const PromoCodeService = {
  addPromoCode,
  getAllPromoCode,
  getPromoCodeByCourseId,
  deletePromoCode,
};
