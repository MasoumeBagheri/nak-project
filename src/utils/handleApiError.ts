import axios from "axios";

export const handleApiError = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const apiMessage = error.response?.data?.message;
    return apiMessage || "خطایی از سمت سرور دریافت شد.";
  }

  return "خطای ناشناخته‌ای رخ داد.";
};
