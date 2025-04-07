import { useCallback, useEffect, useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { Avatar, Box, Button, Card, Container, Divider, Skeleton, Stack, SvgIcon, Typography, Unstable_Grid2 as Grid } from '@mui/material';
import { OrdersSearch } from 'src/sections/orders/orders-search';
import { OrdersTable } from 'src/sections/orders/orders-table';
import { getOrders, getOrdersStats } from 'src/utils/products-api';
import { Add, Category, Grid4x4Outlined, TableChart } from '@mui/icons-material';
import Modal from '../components/modal';
import AddProductForm from 'src/components/addProductForm';
import Breadcrumbs from "../components/breadCrumbs";
import CreateCategoryForm from 'src/components/createCategoryForm';

import ShoppingBagIcon from '@heroicons/react/24/solid/ShoppingBagIcon';
import ShoppingCartIcon from '@heroicons/react/24/solid/ShoppingCartIcon';
import { OverviewKpi } from 'src/sections/overview/overview-kpi';
import { OverviewLatestCustomers } from 'src/sections/overview/overview-latest-customers';
import { OverviewSummary } from 'src/sections/overview/overview-summary';
import { getHomeStats } from 'src/utils/products-api';
import { People, Person3, VerifiedUser } from '@mui/icons-material';


const Page = () => {
  const [openModal, setModalOpen] = useState(false);
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [mode, setMode] = useState('table');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);




  // Fetch Stats
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getOrdersStats();
        setStats(data);
      } catch (error) {
        console.error('Error fetching orders stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);


  // Fetch orders
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getOrders();
        setOrders(data);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // Filter orders based on search query
  const filteredOrders = useMemo(() => {
    return orders.filter((order) =>
      order?.first_name.toLowerCase().includes(query.toLowerCase())
    );
  }, [query, orders]);

  // Get paginated data from filtered orders
  const paginatedOrders = useMemo(() => {
    return filteredOrders.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  }, [filteredOrders, page, rowsPerPage]);

  const handleModeChange = useCallback((event, value) => {
    if (value) {
      setMode(value);
    }
  }, []);

  const handleQueryChange = useCallback((value) => {
    setQuery(value);
    setPage(0); // Reset to first page when searching
  }, []);

  const handleChangePage = useCallback((event, newPage) => {
    setPage(newPage);
  }, []);

  const handleChangeRowsPerPage = useCallback((event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  }, []);

  // if (loading) {
  //   return <Typography>Loading...</Typography>;
  // }


  // console.log(orders);

  return (
    <>
      <Helmet>
        <title>Orders</title>
      </Helmet>
      
      <Box sx={{ flexGrow: 1, py: 8 }}>
        <Container maxWidth="xl">


          
          <Stack spacing={3}>
            <Stack alignItems="flex-start" direction="row" justifyContent="space-between" spacing={3}>
              <Typography variant="h4">
                Orders
              </Typography>
              {/* <Stack alignItems="flex-start" direction="row" justifyContent="space-between" spacing={1}>
                <Button
                  color="primary"
                  size="medium"
                  variant="outlined"
                  onClick={() => setCategoryModalOpen(true)}
                >
                  <Add />
                  Create category
                </Button>
                <Button
                  color="primary"
                  size="medium"
                  variant="contained"
                  onClick={() => setModalOpen(true)}
                >
                  <Add />
                  Add product
                </Button>
              </Stack> */}
            </Stack>

            <Grid container spacing={3}>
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
                ) : (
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
                              <Category />
                            </SvgIcon>
                          </Avatar>
                        }
                        label='All orders'
                        value={stats.total_orders}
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
                        label='Last 7 days Orders'
                        value={stats.last_7_days_orders}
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
                              {/* <ShoppingBagIcon /> */}
                              <TableChart />
                            </SvgIcon>
                          </Avatar>
                        }
                        label='Pending orders'
                        value={stats.pending_orders}
                      />
                    </Grid>
                  </>
                )
              }
              
            </Grid>
            {
              loading ? (
                <Grid xs={12}>
                    <Grid container spacing={2}>
                      <Grid xs={12} md={8}>
                        <Skeleton width="100%" />
                        <Skeleton width="100%" />
                      </Grid>
                      <Grid xs={12} md={2}>
                        <Skeleton width="100%" />
                        <Skeleton width="100%" />
                      </Grid>
                      <Grid xs={12} md={2}>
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
                <Card>
                  <OrdersSearch
                    mode={mode}
                    onModeChange={handleModeChange}
                    onQueryChange={handleQueryChange}
                    query={query}
                  />
                  <Divider />
                  {/* <OrdersTable
                    count={filteredOrders.length} // Use filtered length
                    items={paginatedOrders}
                    page={page}
                    rowsPerPage={rowsPerPage}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                  /> */}
                </Card>
              )
            }
          </Stack>

          {/* Add Product Modal */}
          <Modal
            title="Add New Product"
            open={openModal}
            onClose={() => setModalOpen(false)}
          >
            <AddProductForm onClose={() => setModalOpen(false)} />
          </Modal>
          
          {/* Create Category Modal */}
          <Modal
            title="Create New Category"
            open={categoryModalOpen}
            onClose={() => setCategoryModalOpen(false)}
          >
            <CreateCategoryForm onClose={() => setCategoryModalOpen(false)} />
          </Modal>
        </Container>
      </Box>
    </>
  );
};

export default Page;
















// import { useCallback, useState } from 'react';
// import { Helmet } from 'react-helmet-async';
// import { subHours, subMinutes } from 'date-fns';
// import { Box, Button, Card, Container, Divider, Stack, Typography } from '@mui/material';
// import { OrdersSearch } from 'src/sections/orders/orders-search';
// import { OrdersTable } from 'src/sections/orders/orders-table';

// const now = new Date();

// const orders = [
//   {
//     id: '5273',
//     createdAt: subMinutes(now, 21).getTime(),
//     currency: '$',
//     customer: {
//       name: 'Devon Lane'
//     },
//     status: 'delivered',
//     totalAmount: 192.5,
//     updatedAt: subMinutes(now, 7).getTime()
//   },
//   {
//     id: '9265',
//     createdAt: subMinutes(now, 56).getTime(),
//     currency: '$',
//     customer: {
//       name: 'Livia Louthe'
//     },
//     status: 'complete',
//     totalAmount: 631,
//     updatedAt: subMinutes(now, 54).getTime()
//   },
//   {
//     id: '9266',
//     createdAt: subHours(subMinutes(now, 31), 2).getTime(),
//     currency: '$',
//     customer: {
//       name: 'Peri Ottawell'
//     },
//     status: 'placed',
//     totalAmount: 631,
//     updatedAt: subHours(subMinutes(now, 43), 1).getTime()
//   },
//   {
//     id: '1090',
//     createdAt: subHours(subMinutes(now, 51), 2).getTime(),
//     currency: '$',
//     customer: {
//       name: 'Thadeus Jacketts'
//     },
//     status: 'processed',
//     totalAmount: 100,
//     updatedAt: subHours(subMinutes(now, 13), 2).getTime()
//   },
//   {
//     id: '1111',
//     createdAt: subHours(subMinutes(now, 6), 3).getTime(),
//     currency: '$',
//     customer: {
//       name: 'Rad Jose'
//     },
//     status: 'processed',
//     totalAmount: 60,
//     updatedAt: subHours(subMinutes(now, 54), 2).getTime()
//   },
//   {
//     id: '2475',
//     createdAt: subHours(subMinutes(now, 17), 4).getTime(),
//     currency: '$',
//     customer: {
//       name: 'Eydie Hopkyns'
//     },
//     status: 'complete',
//     totalAmount: 1200,
//     updatedAt: subHours(subMinutes(now, 1), 2).getTime()
//   }
// ];

// const Page = () => {
//   const [mode, setMode] = useState('table');
//   const [query, setQuery] = useState('');
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(5);

//   const handleModeChange = useCallback(
//     (event, value) => {
//       if (value) {
//         setMode(value);
//       }
//     },
//     []
//   );

//   const handleQueryChange = useCallback(
//     (value) => {
//       setQuery(value);
//     },
//     []
//   );

//   const handleChangePage = useCallback(
//     (event, value) => {
//       setPage(value);
//     },
//     []
//   );

//   const handleChangeRowsPerPage = useCallback(
//     (event) => {
//       setRowsPerPage(parseInt(event.target.value, 10));
//       setPage(0);
//     },
//     []
//   );

//   return (
//     <>
//       <Helmet>
//         <title>
//           Orders
//         </title>
//       </Helmet>
//       <Box
//         sx={{
//           flexGrow: 1,
//           py: 8
//         }}
//       >
//         <Container maxWidth="xl">
//           <Stack spacing={3}>
//             <Stack
//               alignItems="flex-start"
//               direction="row"
//               justifyContent="space-between"
//               spacing={3}
//             >
//               <Typography variant="h4">
//                 Orders
//               </Typography>
//               {/* <Button
//                 color="primary"
//                 size="large"
//                 variant="contained"
//               >
//                 Add
//               </Button> */}
//             </Stack>
//             <div>
//               <Card>
//                 <OrdersSearch
//                   mode={mode}
//                   onModeChange={handleModeChange}
//                   onQueryChange={handleQueryChange}
//                   query={query}
//                 />
//                 <Divider />
//                 <OrdersTable
//                   count={orders.length}
//                   items={orders}
//                   page={page}
//                   rowsPerPage={rowsPerPage}
//                   onPageChange={handleChangePage}
//                   onRowsPerPageChange={handleChangeRowsPerPage}
//                 />
//               </Card>
//             </div>
//           </Stack>
//         </Container>
//       </Box>
//     </>
//   );
// };

// export default Page;
