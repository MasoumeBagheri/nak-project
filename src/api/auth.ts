import api from "./axios";

import type { SignIn } from "../features/auth/signin/types/signin.types";
import type { SignUp } from "../features/auth/signup/types/signup.schema";

export const registerUser = async (data: SignUp) => {
  const response = await api.post("/users/register", data);
  return response.data;
};

export const loginUser = async (data: SignIn) => {
  const response = await api.post("/auth/login", data);
  return response.data;
};
