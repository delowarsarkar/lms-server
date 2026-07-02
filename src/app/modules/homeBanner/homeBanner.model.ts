import { Schema, model } from 'mongoose';
import { IHomeBanner } from './homeBanner.interface';

const homeBannerSchema = new Schema<IHomeBanner>(
  {
    bannerTitle: {
      type: String,
      required: true,
    },
    bannerVideo: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
  }
);

export const HomeBanner = model<IHomeBanner>('HomeBanner', homeBannerSchema);
