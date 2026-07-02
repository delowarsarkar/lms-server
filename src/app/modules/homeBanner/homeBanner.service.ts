import { IHomeBanner } from './homeBanner.interface';
import { HomeBanner } from './homeBanner.model';

const addHomeBanner = async (data: IHomeBanner): Promise<IHomeBanner> => {
  const result = await HomeBanner.create(data);

  return result;
};

const getHomeBanners = async (): Promise<IHomeBanner[]> => {
  const result = await HomeBanner.find({})

  return result;
};

const updateHomeBanner = async (
  id: string,
  data: IHomeBanner
): Promise<IHomeBanner | null> => {
  const result = await HomeBanner.findByIdAndUpdate(id, data, { new: true });

  return result;
};

export const HomeBannerService = {
  addHomeBanner,
  getHomeBanners,
  updateHomeBanner,
};
