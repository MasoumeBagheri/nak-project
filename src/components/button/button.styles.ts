import styled from "@emotion/styled";

export const StyledButton = styled.button<{
  variant?: "primary" | "secondary" | "danger";
}>`
  padding: 12px 20px;
  border-radius: 8px;
  font-weight: bold;
  font-size: 16px;
  cursor: pointer;
  border: none;
  transition: background-color 0.3s;

  ${({ variant }) => {
    switch (variant) {
      case "secondary":
        return `
          background-color: #e5e7eb;
          color: #111827;
        `;
      case "danger":
        return `
          background-color: #ef4444;
          color: white;
        `;
      case "primary":
      default:
        return `
          background-color: #3b82f6;
          color: white;
        `;
    }
  }}

  &:hover {
    opacity: 0.9;
  }
`;
