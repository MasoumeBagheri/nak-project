import { useNavigate } from "react-router-dom";
import { FaBoxOpen, FaSignOutAlt, FaTags } from "react-icons/fa";

import { useAuthStore } from "../../store/authStore";
import { getUserFromToken } from "../../utils/getUserFromToken";

import {
  AvatarIcon,
  Divider,
  Logout,
  NavItem,
  NavList,
  ProfileSection,
  SidebarContainer,
  StyledNavLink,
  UserName,
} from "./sidebar.styles";

export const Sidebar = () => {
  const navigate = useNavigate();
  const setAccessToken = useAuthStore((state) => state.setAccessToken);

  const accessToken = useAuthStore((state) => state.accessToken);
  const user = accessToken ? getUserFromToken(accessToken) : null;

  const handleLogout = () => {
    setAccessToken("");
    navigate("/signin");
  };
  return (
    <SidebarContainer>
      <ProfileSection>
        <AvatarIcon />
        <UserName>{user ? `${user.username} ` : "Guest"}</UserName>
      </ProfileSection>

      <NavList>
        <StyledNavLink to="/attribute">
          <NavItem>
            <FaTags />
            <span>Attributes</span>
          </NavItem>
        </StyledNavLink>

        <StyledNavLink to="/products">
          <NavItem>
            <FaBoxOpen />
            <span>Products</span>
          </NavItem>
        </StyledNavLink>
      </NavList>

      <Divider />

      <Logout onClick={handleLogout}>
        <FaSignOutAlt />
        <span>Logout</span>
      </Logout>
    </SidebarContainer>
  );
};
