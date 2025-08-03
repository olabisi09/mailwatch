import { APIResponse } from "./types";

export const successResponse = <T>(
  status: number,
  message: string,
  data: T
): APIResponse<T> => {
  return {
    status,
    success: true,
    message,
    data,
  };
};

export const errorResponse = (
  status: number,
  message: string
): APIResponse<null> => {
  return {
    status,
    success: false,
    message,
    data: null,
  };
};
