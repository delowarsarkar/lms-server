/* eslint-disable @typescript-eslint/no-non-null-assertion */
import { paginationHelpers } from '../../../helpers/paginationHelper';
import { IPaginationOptions } from '../../../interfaces/pagination';
import { IWebFeedback } from './webFeedback.interface';
import { WebFeedback } from './webFeedback.model';

const addWebFeedback = async (payload: IWebFeedback): Promise<IWebFeedback> => {
  const result = await WebFeedback.create(payload);

  return result;
};

const getFeedbackByStudentId = async (
  paginationOptions: IPaginationOptions,
  studentId: string
) => {
  const { limit, page, skip } =
    paginationHelpers.calculatePagination(paginationOptions);

  const result = await WebFeedback.find({ studentId })
    .populate('studentId')
    .skip(skip)
    .limit(limit);

  const total = await WebFeedback.countDocuments();

  return {
    meta: {
      page,
      limit,
      total,
    },
    data: result,
  };
};

const updateWebFeedback = async (
  feedbackId: string,
  updatedData: Partial<IWebFeedback>
): Promise<IWebFeedback | null> => {
  const result = await WebFeedback.findByIdAndUpdate(
    { _id: feedbackId },
    updatedData,
    {
      new: true,
    }
  );

  return result;
};

const deleteWebFeedback = async (
  feedbackId: string
): Promise<IWebFeedback | null> => {
  const result = await WebFeedback.findByIdAndDelete({ _id: feedbackId });

  return result;
};

const getAllWebFeedback = async (): Promise<IWebFeedback[]> => {
  const result = await WebFeedback.find().populate('studentId');

  return result;
};

export const WebFeedbackService = {
  addWebFeedback,
  getFeedbackByStudentId,
  updateWebFeedback,
  deleteWebFeedback,
  getAllWebFeedback
};
