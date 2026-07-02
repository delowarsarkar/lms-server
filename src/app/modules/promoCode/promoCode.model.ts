import { Schema, model } from 'mongoose';
import { IPromoCode } from './promoCode.interface';

const promoCodeSchema = new Schema<IPromoCode>(
  {
    courseId: {
      type: Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    promoCode: {
      type: String,
      required: true,
      unique: true,
    },
    discount: {
      type: Number,
      required: true,
    },
    image: {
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

export const PromoCode = model<IPromoCode>('PromoCode', promoCodeSchema);
