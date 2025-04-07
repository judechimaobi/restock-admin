import { useLocation, useNavigate } from "react-router-dom";
import { TopNav } from "./top-nav";
import { SideNav } from "./side-nav";
import { Footer } from "./footer";
import { styled } from "@mui/material/styles";
import PropTypes from "prop-types";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";

const SIDE_NAV_WIDTH = 73;
const TOP_NAV_HEIGHT = 64;

const LayoutRoot = styled("div")(({ theme }) => ({
  backgroundColor: theme.palette.background.default,
  display: "flex",
  flex: "1 1 auto",
  maxWidth: "100%",
  paddingTop: TOP_NAV_HEIGHT,
  [theme.breakpoints.up("lg")]: {
    paddingLeft: SIDE_NAV_WIDTH,
  },
}));

const LayoutContainer = styled("div")({
  display: "flex",
  flex: "1 1 auto",
  flexDirection: "column",
  width: "100%",
});

export const DashboardLayout = (props) => {
  const { children } = props;
  const location = useLocation();
  const navigate = useNavigate();

  const isLoginPage = location.pathname === "/login";

  // Check if user is authenticated
  const isAuthenticated = sessionStorage.getItem("isAuthenticated") === "true";

  useEffect(() => {
    if (!isAuthenticated && !isLoginPage) {
      navigate("/login"); // Redirect to login page if not authenticated
    }
  }, [isAuthenticated, isLoginPage, navigate]);

  if (isLoginPage) {
    return children; // If on login page, just render children (no layout)
  }

  if (!isAuthenticated) {
    return null; // Prevent rendering until redirected
  }

  return (
    <>
      <Helmet>
        <style>
          {`
            @font-face {
              font-family: 'Nexa';
              src: url('/assets/fonts/Nexa-light.ttf') format('truetype');
              font-weight: 300;
              font-style: normal;
              font-display: swap;
            }

            @font-face {
              font-family: 'Nexa';
              src: url('/assets/fonts/Nexa-regular.ttf') format('truetype');
              font-weight: 400;
              font-style: normal;
              font-display: swap;
            }

            @font-face {
              font-family: 'Nexa';
              src: url('/assets/fonts/Nexa-bold.ttf') format('truetype');
              font-weight: 600;
              font-style: normal;
              font-display: swap;
            }

            @font-face {
              font-family: 'Nexa';
              src: url('/assets/fonts/Nexa-heavy.ttf') format('truetype');
              font-weight: 800;
              font-style: normal;
              font-display: swap;
            }

          `}
        </style>
      </Helmet>
      <TopNav />
      <SideNav />
      <LayoutRoot>
        <LayoutContainer>
          {children}
          <Footer />
        </LayoutContainer>
      </LayoutRoot>
    </>
  );
};

DashboardLayout.propTypes = {
  children: PropTypes.node,
};
