import React, { useState, useEffect, useContext } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { Avatar, Stack, Box, Link, Popover, Button, Typography, Skeleton, Grid } from '@mui/material';
import { adminLogout, getAdminDetails } from 'src/apis';

import { AuthContext } from '../../context/AuthContext';

const TOP_NAV_HEIGHT = 64;

export const TopNav = () => {
  const { token } = useContext(AuthContext);
  const adminSessionDetails = JSON.parse(sessionStorage.getItem("admin")) || {};

  const [admin, setAdmin] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();


  // Fetch admin details
  useEffect(() => {
    const fetchAdminDetails = async () => {
      try {
        const data = await getAdminDetails(adminSessionDetails?.id);
        setAdmin(data.admin);
      } catch (error) {
        console.error('Error fetching admin details:', error);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchAdminDetails();
  }, [adminSessionDetails?.id, token]);

  const handleClickOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleProfile = () => {
    navigate('/profile'); // Navigate to profile page
    handleClose(); // Close the popover
  };

  const handleLogout = () => {
    adminLogout(); // Call the logout function
    sessionStorage.removeItem("admin"); // Clear admin data
    handleClose(); // Close the popover
  };

  return (
    <Box
      component="header"
      sx={{
        backgroundColor: 'common.white',
        color: 'neutral.900',
        position: 'fixed',
        width: '100%',
        zIndex: (theme) => theme.zIndex.appBar
      }}
    >
      <Stack
        direction="row"
        justifyContent="space-between"
        sx={{
          minHeight: TOP_NAV_HEIGHT,
          px: 3
        }}
      >
        <Stack
          alignItems="center"
          direction="row"
          spacing={3}
        >
          <Box
            component={RouterLink}
            to="/"
            sx={{
              display: 'inline-flex',
            }}
          >
            <img
              src="logo-icon-text.png"
              height={50}
              alt="Logo"
            />
          </Box>
        </Stack>
        {/* Display Admin Username */}
          {
            loading ? (
              <Grid container item md={2} gap={2}>
                <Skeleton width="50%" />
                <Skeleton width="20%" />
              </Grid>
            ) : (
              <>
              <Stack alignItems="center" direction="row" spacing={2} onClick={handleClickOpen}>
                <Stack alignItems="right" direction="column">
                  <Typography color="inherit" textAlign="right" variant="body1">
                    {`${admin?.first_name} ${admin?.last_name}`  || ""}
                  </Typography>
                  <Typography color="inherit" textAlign="right" variant="caption">
                    {`@${admin?.username}` || ""}
                  </Typography>
                </Stack>
                <Avatar src={admin?.image_url || "/assets/avatars/user-icon.jpg"} variant="rounded" />
              </Stack>
              </>
            )
          }
        {/* Popover for Logout & Profile */}
        <Popover
          open={Boolean(anchorEl)}
          anchorEl={anchorEl}
          onClose={handleClose}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'left',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'left',
          }}
          PaperProps={{
            sx: {
              width: 200,
              padding: 2,
            },
          }}
        >
          <Button onClick={handleProfile} fullWidth>Profile</Button>
          <Button onClick={handleLogout} fullWidth color="error">Logout</Button>
        </Popover>
      </Stack>
    </Box>
  );
};
