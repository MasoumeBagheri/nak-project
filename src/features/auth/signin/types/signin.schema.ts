import z from "zod";

export const signInSchema = z.object({
  userName: z.string().min(3, "نام کاربری الزامی است"),
  password: z.string().min(6, "رمز عبور حداقل باید ۶ کاراکتر باشد"),
});
