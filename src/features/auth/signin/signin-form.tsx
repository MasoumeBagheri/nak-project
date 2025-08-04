import { FormProvider, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { FiLogIn } from "react-icons/fi";

import { InputField } from "../../../components/input";
import { Button } from "../../../components/button";

import type { SignIn } from "./types/signin.types";
import { signInSchema } from "./types/signin.schema";

import { useAuthStore } from "../../../store/authStore";

import { loginUser } from "../../../api/auth";
import { handleApiError } from "../../../utils/handleApiError";

import {
  ButtonRow,
  FormContainer,
  FormTitle,
} from "../../../styles/form.style";

const SignInForm = () => {
  const navigate = useNavigate();

  const setAccessToken = useAuthStore((state) => state.setAccessToken);

  const methods = useForm<SignIn>({
    resolver: zodResolver(signInSchema),
  });

  const onSubmit = async (data: SignIn) => {
    try {
      const result = await loginUser(data);
      setAccessToken(result.access_token);

      toast.success("!ورود با موفقیت انجام شد", {
        position: "top-right",
      });

      navigate("/dashboard");
    } catch (error: unknown) {
      const message = handleApiError(error);
      toast.error(message || "خطا در ورود", {
        position: "top-right",
      });
    }
  };
  return (
    <FormProvider {...methods}>
      <FormContainer onSubmit={methods.handleSubmit(onSubmit)}>
        <FormTitle>Sign In</FormTitle>
        <InputField
          name="userName"
          label="Username"
          placeholder="Enter your username"
        />
        <InputField
          name="password"
          label="Password"
          type="password"
          placeholder="Enter your password"
        />
        <ButtonRow>
          <Button type="submit" variant="primary" style={{ flex: 1 }}>
            Sign In
          </Button>

          <Button
            type="button"
            variant="secondary"
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
            }}
            onClick={() => navigate("/signup")}
          >
            <FiLogIn size={18} />
            Sign Up
          </Button>
        </ButtonRow>
      </FormContainer>
    </FormProvider>
  );
};

export default SignInForm;
