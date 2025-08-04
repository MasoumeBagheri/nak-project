/** @jsxImportSource @emotion/react */

import { getUserFromToken } from "../../utils/getUserFromToken";
import { dashboardWrapper, main, card } from "./dashboard.style";
import { useAuthStore } from "../../store/authStore";

const DashboardPage = () => {
  const accessToken = useAuthStore((state) => state.accessToken);
  const user = accessToken ? getUserFromToken(accessToken) : null;

  return (
    <div css={dashboardWrapper}>
      <main css={main}>
        <div css={card}>
          <h2>Hello, {user?.username || "Guest"} 👋🏻</h2>
          <p>I'm very happy you are here,</p>
          <p>I hope you find this dashboard easy and useful to use 😌</p>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
