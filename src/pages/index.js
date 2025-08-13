import { useCallback, useEffect, useContext, useState, useMemo } from 'react';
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
import { getHomeStats, getReportStats, getRevenueForLast30Days } from 'src/apis';
import { AuthContext } from '../context/AuthContext';

import { People, Person3, VerifiedUser } from '@mui/icons-material';
import { formatNaira } from 'src/utils/helpers';


const now = new Date();

const Page = () => {

  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reportStats, setReportStats ] = useState([]);
  const [loadingReportStats, setLoadingReportStats] = useState(true);
  const [revenueForLast30Days, setRevenueForLast30Days ] = useState([]);
  const [loadingRevenueStats, setLoadingRevenueStats] = useState(true);

  const { token } = useContext(AuthContext);
  // const token = sessionStorage.getItem('token', token);


  // Fetch Stats
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getHomeStats();
        setStats(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchStats();
  }, [token]);

  // Fetch Report Stats
  useEffect(() => {
    setLoadingReportStats(true);
    const fetchReportStats = async () => {
      try {
        const data = await getReportStats();
        setReportStats(data);
      } catch (error) {
        console.error('Error fetching sales stats:', error);
      } finally {
        setLoadingReportStats(false);
      }
    };

    if (token) fetchReportStats();
  }, [token]);

  // Fetch Revenue For Last 30 Days
  useEffect(() => {
    const fetchRevenueForLast30Days = async () => {
      try {
        const data = await getRevenueForLast30Days();
        setRevenueForLast30Days(data);
      } catch (error) {
        console.error('Error fetching sales stats:', error);
      } finally {
        setLoadingRevenueStats(false);
      }
    };

    if (token) fetchRevenueForLast30Days();
  }, [token]);


  console.log("reportStats: ", reportStats);
  const dates = revenueForLast30Days.map(item => item.date);
  const revenues = revenueForLast30Days.map(item => item.revenue);
  
  
  return (
  <>
    <Helmet>
      <title>
        Overview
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
              Reports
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
                        label='Users'
                        value={`${stats.total_users}`}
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
                        label='Products'
                        value={`${stats.total_products}`}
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
                        label='Orders'
                        value={`${stats.total_orders}`}
                      />
                    </Grid>
                  </>

                )
              }
              {
                loadingReportStats ? (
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
                          data: revenues,
                          name: 'Revenue'
                        }
                      ]}
                      stats={[
                        {
                          label: 'Revenue',
                          desc: 'Total amount collected from customer',
                          value: `${formatNaira(reportStats.total_revenue)}`
                        },
                        {
                          label: 'Gross sales',
                          desc: 'Cost of all items before tax or shipping',
                          value: `${formatNaira(reportStats.gross_sales)}`
                        },
                        {
                          label: 'Net sales',
                          desc: 'Sales revenue excluding VAT (shipping is usually separate income)',
                          value: `${formatNaira(reportStats.net_sales)}`
                        },
                        {
                          label: 'Avg order value',
                          value: `${formatNaira(reportStats.avg_order_value)}`
                        },
                        {
                          label: 'Pending orders',
                          value: `${reportStats.pending_orders}`
                        },
                      ]}
                      dates={dates}
                    />
                  </Grid>
                )
              }
            </Grid>
          </div>
        </Stack>
      </Container>
    </Box>
  </>
)};

export default Page;
