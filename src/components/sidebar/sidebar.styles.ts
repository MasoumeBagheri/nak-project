/** @jsxImportSource @emotion/react */
import { NavLink } from "react-router-dom";
import styled from "@emotion/styled";
import { FaUserCircle } from "react-icons/fa";

export const SidebarContainer = styled.aside`
  width: 250px;
  height: 100vh;
  background-color: #fff;
  padding: 2rem 1rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border-right: 1px solid #e5e5e5;
`;

export const ProfileSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
`;

export const AvatarIcon = styled(FaUserCircle)`
  font-size: 40px;
  color: #000;
`;

export const UserName = styled.p`
  font-size: 14px;
  font-weight: 500;
  color: #1f1f1f;
  text-align: center;
`;

export const NavList = styled.nav`
  display: flex;
  flex-direction: column;
  margin-top: 2rem;
  gap: 1rem;
`;

export const NavItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: #555;
  font-size: 14px;
  cursor: pointer;
  padding-left: 0.5rem;

  &:hover {
    color: #000;
  }

  svg {
    font-size: 16px;
  }
`;

export const Divider = styled.div`
  width: 100%;
  height: 1px;
  background-color: #ddd;
  margin: 1rem 0;
`;

export const Logout = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 14px;
  color: #333;
  cursor: pointer;
  padding-left: 0.5rem;

  &:hover {
    color: #000;
  }

  svg {
    font-size: 16px;
  }
`;

export const StyledNavLink = styled(NavLink)`
  text-decoration: none;
  color: inherit;

  &.active {
    font-weight: bold; /* یا هر استایلی برای active */
  }
`;
