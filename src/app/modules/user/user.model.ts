import bcrypt from 'bcrypt';
import { Schema, model } from 'mongoose';
import config from '../../../config';
import { ISocialAccounts, IUser, UserModel } from './user.interface';

const socialAccSchema = new Schema<ISocialAccounts>({
  facebook: {
    type: String,
  },
  linkedIn: {
    type: String,
  },
  twitter: {
    type: String,
  },
  website: {
    type: String,
  },
});

const enrolledSchema = new Schema({
  courseId: {
    type: Schema.Types.ObjectId,
    ref: 'Course',
  },
})

const enrolledLiveClassSchema = new Schema({
  liveCourseId: {
    type: Schema.Types.ObjectId,
    ref: 'LiveCourse',
  },
  topics: {
    type: [String],
  }
})

const userSchema = new Schema<IUser, UserModel>(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    emailVerified: {
      type: Boolean,
      default: false,
    },
    role: {
      type: String,
      default: 'user',
    },
    password: {
      type: String,
      select: 0,
    },
    phoneNumber: {
      type: String,
    },
    profileImg: {
      type: String,
    },
    address: {
      type: String,
    },
    skill: {
      type: String,
    },
    gender: {
      type: String,
      enum: {
        values: ['Male', 'Female', 'Others'],
        message:
          "{VALUE} isn't valid. please select 'Male', 'Female', or 'Others' ",
      },
    },
    age: {
      type: String,
    },
    bio: {
      type: String,
    },
    enrolledCourses: [enrolledSchema],
    enrolledLiveClass: [enrolledLiveClassSchema],
    socialAcc: socialAccSchema,
    completedCourses: [
      {
        course: {
          type: Schema.Types.ObjectId,
          ref: 'Course',
        },
      },
    ],
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
    },
  }
);

userSchema.pre('save', async function (next) {
  if (this.password) {
    this.password = await bcrypt.hash(
      this.password,
      Number(config.bycrypt_salt_rounds)
    );
  }

  next();
});

export const User = model<IUser, UserModel>('User', userSchema);
