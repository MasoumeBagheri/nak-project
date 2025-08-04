import type { InputHTMLAttributes } from "react";
import { useFormContext } from "react-hook-form";
import { Wrapper, Label, StyledInput, ErrorText } from "./InputField.styles";

type InputFieldProps = {
  name: string;
  label?: string;
  placeholder?: string;
  type?: string;
} & InputHTMLAttributes<HTMLInputElement>;

export const InputField: React.FC<InputFieldProps> = ({
  name,
  label,
  placeholder,
  type = "text",
  ...rest
}) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const error = errors[name]?.message as string | undefined;

  return (
    <Wrapper>
      {label && <Label htmlFor={name}>{label}</Label>}
      <StyledInput
        id={name}
        hasError={!!error}
        placeholder={placeholder}
        type={type}
        {...register(name)}
        {...rest}
      />
      {error && <ErrorText>{error}</ErrorText>}
    </Wrapper>
  );
};
