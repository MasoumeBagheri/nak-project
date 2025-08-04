import styled from "@emotion/styled";

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 100%;
`;

export const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: #1e1e1e;
`;

export const StyledInput = styled.input<{ hasError?: boolean }>`
  padding: 0.75rem 0.875rem;
  font-size: 15px;
  border: 1px solid ${({ hasError }) => (hasError ? "#EF4444" : "#D1D5DB")};
  border-radius: 0.5rem;
  transition: border 0.2s ease;

  &:focus {
    outline: none;
    border-color: ${({ hasError }) => (hasError ? "#EF4444" : "#3B82F6")};
    box-shadow: 0 0 0 2px
      ${({ hasError }) =>
        hasError ? "rgba(239, 68, 68, 0.3)" : "rgba(59, 130, 246, 0.3)"};
  }

  &::placeholder {
    color: #a0a0a0;
    font-size: 13px;
  }
`;

export const ErrorText = styled.span`
  color: #ff5a5f;
  font-size: 12px;
  margin-top: 2px;
`;
