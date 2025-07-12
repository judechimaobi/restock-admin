import { useCallback, useEffect, useState, useContext } from 'react';
import { Helmet } from 'react-helmet-async';
import { subDays, subHours, subMinutes } from 'date-fns';
import ShoppingBagIcon from '@heroicons/react/24/solid/ShoppingBagIcon';
import ShoppingCartIcon from '@heroicons/react/24/solid/ShoppingCartIcon';
import CurrencyDollarIcon from '@heroicons/react/24/solid/CurrencyDollarIcon';
import {
  Avatar,
  Box,
  Container,
  Stack,
  SvgIcon,
  Typography,
  Unstable_Grid2 as Grid,
  Skeleton
} from '@mui/material';
import { OverviewKpi } from 'src/sections/overview/overview-kpi';
import { OverviewLatestCustomers } from 'src/sections/overview/overview-latest-customers';
import { OverviewSummary } from 'src/sections/overview/overview-summary';
import { getUserStats, getUserAcquisitionLast30Days, getAllUsers } from 'src/apis';
import { People, Person3, VerifiedUser } from '@mui/icons-material';
import { formatNaira } from 'src/utils/helpers';
import { AuthContext } from '../context/AuthContext';

const now = new Date();

const Page = () => {
  const { token } = useContext(AuthContext);

  const [userStats, setUserStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userAcquisitionReportStats, setUserAcquisitionReportStats ] = useState([]);
  const [loadingSalesStats, setLoadingSalesStats] = useState(true);
  const [revenueForLast30Days, setRevenueForLast30Days ] = useState([]);
  const [loadingRevenueStats, setLoadingRevenueStats] = useState(true);


  // Fetch User Stats
  useEffect(() => {
    setLoading(true);
    const fetchUserStats = async () => {
      try {
        const data = await getUserStats();
        setUserStats(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchUserStats();
  }, [token]);

  // Fetch User Acquisition Report Stats
  useEffect(() => {
    const fetchUserAcquisitionReportStats = async () => {
      try {
        const data = await getUserAcquisitionLast30Days();
        setUserAcquisitionReportStats(data);
      } catch (error) {
        console.error('Error fetching sales stats:', error);
      } finally {
        setLoadingSalesStats(false);
      }
    };
    
    if (token) fetchUserAcquisitionReportStats();
  }, [token]);

  // const dates = userAcquisitionReportStats.map(item => item.date);
  // const newUsers = userAcquisitionReportStats.map(item => item.new_users);
  
  const dates = Array.isArray(userAcquisitionReportStats)
  ? userAcquisitionReportStats.map(item => item.date)
  : [];
  
  const newUsers = Array.isArray(userAcquisitionReportStats)
    ? userAcquisitionReportStats.map(item => item.new_users)
    : [];


  
  return (
  <>
    <Helmet>
      <title>
        Users
      </title>
    </Helmet>
    <Box
      sx={{
        flexGrow: 1,
        py: 8
      }}
    >
      <Container maxWidth="xl">
        <Stack spacing={3}>
          <div>
            <Typography variant="h4">
              Users
            </Typography>
          </div>
          <div>
            <Grid
              container
              spacing={3}
            >
              {
                loading ? (
                  <>
                    <Grid xs={12} md={4}>
                      <Skeleton width="40%" />
                      <Skeleton width="100%" />
                    </Grid>
                    <Grid xs={12} md={4}>
                      <Skeleton width="40%" />
                      <Skeleton width="100%" />
                    </Grid>
                    <Grid xs={12} md={4}>
                      <Skeleton width="40%" />
                      <Skeleton width="100%" />
                    </Grid>
                  </>
                )  : (
                  <>
                    <Grid
                      xs={12}
                      md={4}
                    >
                      <OverviewSummary
                        icon={
                          <Avatar
                            sx={{
                              backgroundColor: 'primary.main',
                              color: 'primary.contrastText',
                              height: 56,
                              width: 56
                            }}
                          >
                            <SvgIcon>
                              <People />
                            </SvgIcon>
                          </Avatar>
                        }
                        label='All Users'
                        desc='All signup users'
                        value={userStats.total_users}
                      />
                    </Grid>
                    <Grid
                      xs={12}
                      md={4}
                    >
                      <OverviewSummary
                        icon={
                          <Avatar
                            sx={{
                              backgroundColor: 'primary.main',
                              color: 'primary.contrastText',
                              height: 56,
                              width: 56
                            }}
                          >
                            <SvgIcon>
                              <ShoppingCartIcon />
                            </SvgIcon>
                          </Avatar>
                        }
                        label='Active users'
                        desc='Logged in within the last 30 days'
                        value={userStats.active_users}
                        
                      />
                    </Grid>
                    <Grid
                      xs={12}
                      md={4}
                    >
                      <OverviewSummary
                        icon={
                          <Avatar
                            sx={{
                              backgroundColor: 'primary.main',
                              color: 'primary.contrastText',
                              height: 56,
                              width: 56
                            }}
                          >
                            <SvgIcon>
                              <ShoppingBagIcon />
                            </SvgIcon>
                          </Avatar>
                        }
                        label='New users'
                        desc='Joined within the last 30 days'
                        value={userStats.new_users}
                      />
                    </Grid>
                  </>

                )
              }

              {
                loadingSalesStats ? (
                  <Grid xs={12}>
                    <Grid container spacing={3}>
                      <Grid xs={12} md={4}>
                        <Skeleton width="40%" />
                        <Skeleton width="100%" />
                        <Skeleton width="100%" />
                      </Grid>
                      <Grid xs={12} md={4}>
                        <Skeleton width="40%" />
                        <Skeleton width="100%" />
                        <Skeleton width="100%" />
                      </Grid>
                      <Grid xs={12} md={4}>
                        <Skeleton width="40%" />
                        <Skeleton width="100%" />
                        <Skeleton width="100%" />
                      </Grid>
                    </Grid>
                    <Skeleton width="100%" />
                    <Skeleton width="100%" />
                    <Skeleton width="100%" />
                    <Skeleton width="100%" />
                    <Skeleton width="100%" />
                  </Grid>
                ) : (
                  <Grid xs={12}>
                    <OverviewKpi
                      chartSeries={[
                        {
                          data: newUsers,
                          name: 'New users'
                        }
                      ]}
                      stats={[
                        {
                          label: 'Active users',
                          desc:'Logged in within the last 30 days',
                          value: userStats.active_users
                        },
                        {
                          label: 'New users',
                          desc:'Joined within the last 30 days',
                          value: userStats.new_users
                        }
                      ]}
                      dates={dates}
                    />
                  </Grid>
                )
              }
              {/* <Grid xs={12}>
                <OverviewLatestCustomers
                  customers={[
                    {
                      id: 'a105ac46530704806ca58ede',
                      amountSpent: 684.45,
                      avatar: '/assets/avatars/avatar-fabiano-jorioz.jpg',
                      createdAt: subDays(subHours(subMinutes(now, 7), 3), 2).getTime(),
                      isOnboarded: true,
                      name: 'Fabiano Jorioz',
                      orders: 2
                    },
                    {
                      id: '126ed71fc9cbfabc601c56c5',
                      amountSpent: 0,
                      avatar: '/assets/avatars/avatar-meggie-heinonen.jpg',
                      createdAt: subDays(subHours(subMinutes(now, 7), 3), 2).getTime(),
                      isOnboarded: false,
                      name: 'Meggie Heinonen',
                      orders: 0
                    },
                    {
                      id: 'aafaeb0545357922aff32a7b',
                      amountSpent: 32.25,
                      avatar: '/assets/avatars/avatar-sean-picott.jpg',
                      createdAt: subDays(subHours(subMinutes(now, 11), 2), 3).getTime(),
                      isOnboarded: true,
                      name: 'Sean Picott',
                      orders: 1
                    },
                    {
                      id: '16b526d9e0fefe53f7eba66b',
                      amountSpent: 0,
                      avatar: '/assets/avatars/avatar-bell-covely.jpg',
                      createdAt: subDays(subHours(subMinutes(now, 18), 9), 5).getTime(),
                      isOnboarded: true,
                      name: 'Bell Covely',
                      orders: 0
                    },
                    {
                      id: 'fe035356923629912236d9a2',
                      amountSpent: 125.70,
                      avatar: '/assets/avatars/avatar-giraud-lamlin.jpg',
                      createdAt: subDays(subHours(subMinutes(now, 19), 18), 7).getTime(),
                      isOnboarded: false,
                      name: 'Giraud Lamlin',
                      orders: 1
                    }
                  ]}
                />
              </Grid> */}
            </Grid>
          </div>
        </Stack>
      </Container>
    </Box>
  </>
)};

export default Page;
