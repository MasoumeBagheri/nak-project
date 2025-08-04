import styled from "@emotion/styled";

export const FormContainer = styled.form`
  max-width: 400px;
  margin: auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 24px;
  border-radius: 8px;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.05);
  border: 1px solid #3b82f6;
`;

export const FormTitle = styled.h2`
  text-align: center;
  margin-bottom: 12px;
`;

export const ButtonRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
`;
