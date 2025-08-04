import { useNavigate } from "react-router-dom";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FiLogIn } from "react-icons/fi";
import { toast } from "react-toastify";

import { InputField } from "../../../components/input";
import { Button } from "../../../components/button";

import type { SignUp } from "./types/signup.schema";
import { signUpSchema } from "./types/signup.types";

import { registerUser } from "../../../api/auth";

import { handleApiError } from "../../../utils/handleApiError";

import {
  ButtonRow,
  FormContainer,
  FormTitle,
} from "../../../styles/form.style";

const SignUpForm = () => {
  const navigate = useNavigate();

  const methods = useForm<SignUp>({
    resolver: zodResolver(signUpSchema),
  });
  const onSubmit = async (data: SignUp) => {
    try {
      const result = await registerUser(data);
      console.log("Success:", result);

      toast.success("!ثبت‌ نام با موفقیت انجام شد", {
        position: "top-right",
      });

      navigate("/signin");
    } catch (error: unknown) {
      const message = handleApiError(error);
      toast.error(message || "خطایی در ثبت‌ نام رخ داد", {
        position: "top-right",
      });
    }
  };

  return (
    <FormProvider {...methods}>
      <FormContainer onSubmit={methods.handleSubmit(onSubmit)}>
        <FormTitle>Sign Up</FormTitle>
        <InputField
          name="firstName"
          label="First Name"
          placeholder="Enter your name"
        />
        <InputField
          name="lastName"
          label="Last Name"
          placeholder="Enter your last name"
        />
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
            Sign Up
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
            onClick={() => navigate("/signin")}
          >
            <FiLogIn size={18} />
            Sign In
          </Button>
        </ButtonRow>
      </FormContainer>
    </FormProvider>
  );
};

export default SignUpForm;
