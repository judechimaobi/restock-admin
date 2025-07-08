import { useCallback, useEffect, useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { Avatar, Box, Button, Card, Container, Divider, Skeleton, Stack, SvgIcon, Typography, Unstable_Grid2 as Grid,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
  Link,
 } from '@mui/material';
 import { Scrollbar } from 'src/components/scrollbar';
import { OrdersSearch } from 'src/sections/orders/orders-search';
import { OrderDetailsTable } from 'src/sections/orders/order-details-table';
import { getOrders, getOrdersStats, getOrderItemsByOrderId, getProductTypesByIds, getBillingAddressById } from 'src/utils/products-api';
import { Add, Category, Grid4x4Outlined, TableChart } from '@mui/icons-material';
import Modal from '../components/modal';
import AddProductForm from 'src/components/addProductForm';
import Breadcrumbs from "../components/breadCrumbs";
import CreateCategoryForm from 'src/components/createCategoryForm';

import ShoppingCartIcon from '@heroicons/react/24/solid/ShoppingCartIcon';
import { OverviewSummary } from 'src/sections/overview/overview-summary';
import { getHomeStats } from 'src/utils/products-api';
import { People, Person3, VerifiedUser } from '@mui/icons-material';
import { useLocation } from "react-router-dom";

const Page = () => {
  const [openModal, setModalOpen] = useState(false);
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [mode, setMode] = useState('table');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [orderItems, setOrderItems] = useState([]);
  const [stats, setStats] = useState([]);
  const [idsNeeded, setIdsNeeded] = useState([]);
  const [productTypes, setProductTypes] = useState([]);
  const [loadingItems,  setLoadingItems]  = useState(true);
  const [loadingTypes,  setLoadingTypes]  = useState(true);
  const [loadingBilling,  setLoadingBilling]  = useState(true);
  const [billingAddress, setBillingAddress] = useState([]);
  
  const location = useLocation();
  const order = location.state?.order || {};

  useEffect(() => {
    if (!order?.order_id) return;

    const fetchOrderItems = async () => {
      try {
        const { orderItems } = await getOrderItemsByOrderId(order.order_id);
        setOrderItems(orderItems);
        // Extract unique type IDs: [10, 15, 46, 58, 59, 60, 63]
        const ids = Array.from(
          new Set(orderItems.map(item => item.type_id))
        );
        setIdsNeeded(ids);
      } catch (err) {
        console.error('Error fetching order items:', err);
      } finally {
        setLoadingItems(false);
      }
    };

    fetchOrderItems();
  }, [order]);



  useEffect(() => {
    if (idsNeeded.length === 0) return;

    console.log("idsidsNeeded: ",idsNeeded);

    const fetchProductTypes = async () => {
      try {
        const data = await getProductTypesByIds(idsNeeded);
        setProductTypes(data);
      } catch (err) {
        console.error('Error fetching product types:', err);
      } finally {
        setLoadingTypes(false);
      }
    };

    fetchProductTypes();
  }, [idsNeeded]);
  
  

useEffect(() => {
  if (orderItems.length === 0 || productTypes.length === 0) return;

  // Create a map of type_id → quantity from orderItems
  const quantityMap = {};
  orderItems.forEach(item => {
    quantityMap[item.type_id] = item.quantity;
  });

  // Replace quantity in productTypes with that from orderItems
  const updated = productTypes.map(pt => ({
    ...pt,
    quantity: quantityMap[pt.type_id] ?? pt.quantity,
  }));
  
  setProductTypes(updated);
}, [orderItems, productTypes]);


useEffect(() => {
  if (!order.user_id) return;
  const fetchBillingAddress = async () => {
    try {
      const data = await getBillingAddressById(order.user_id);
      setBillingAddress(data);
    } catch (err) {
        console.error('Error fetching product types:', err);
      } finally {
        setLoadingBilling(false);
      }
    };
    fetchBillingAddress();
  }, [order]);






  // console.log("orderItems: ", orderItems);
  // console.log("BillingAddress: ", billingAddress);







  // Filter order items based on search query
  const filteredOrders = useMemo(() => {
    return productTypes.filter((item) =>
      item?.type_name.toLowerCase().includes(query.toLowerCase())
    );
  }, [query, productTypes]);

  // Get paginated data from filtered order items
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




  return (
    <>
      <Helmet>
        <title>Order details</title>
      </Helmet>
      
      <Box sx={{ flexGrow: 1, py: 8 }}>
        <Container maxWidth="xl">
          <Stack spacing={3}>
            <Stack alignItems="flex-start" direction="row" justifyContent="space-between" spacing={3}>
              <Typography variant="h4">
                Order details
              </Typography>
            </Stack>


            <Grid container spacing={4}>
              {/* First section */}
              <Grid item xs={12} md={4} lg={4}>
                {
                  loadingTypes ? (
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
                    <Scrollbar>
                      <Table sx={{ minWidth: 400 }}>
                        <TableBody>
                          <TableRow>
                            <TableCell sx={{ fontWeight: 'bold', width: 200 }}>
                              Name
                            </TableCell>
                            <TableCell>
                              <Typography variant="inherit" color="inherit">
                                {order.first_name} {order.last_name}
                              </Typography>
                            </TableCell>
                          </TableRow>
                          
                          <TableRow>
                            <TableCell sx={{ fontWeight: 'bold', width: 200 }}>
                                Address line 1
                            </TableCell>
                            <TableCell>
                              <Typography variant="inherit" color="inherit">
                                {billingAddress.address_line1}
                              </Typography>
                            </TableCell>
                          </TableRow>
                          
                          <TableRow>
                            <TableCell sx={{ fontWeight: 'bold', width: 200 }}>
                              Address line 2
                            </TableCell>
                            <TableCell>
                              <Typography variant="inherit" color="inherit">
                                {billingAddress.address_line2}
                              </Typography>
                            </TableCell>
                          </TableRow>
                          
                          <TableRow>
                            <TableCell sx={{ fontWeight: 'bold', width: 200 }}>
                              Phone number
                            </TableCell>
                            <TableCell>
                              <Typography variant="inherit" color="inherit">
                                {billingAddress.phone_of_contact_person}
                              </Typography>
                            </TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </Scrollbar>
                  )
                }
                
              </Grid>

              <Grid item xs={12} md={8} lg={8}>
              {
                loadingTypes ? (
                  <>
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
                  </>
                ) : (
                  <Card>
                    <Typography variant="h5" p={3} pb={0}>
                      Order items
                    </Typography>
                    <OrdersSearch
                      mode={mode}
                      onModeChange={handleModeChange}
                      onQueryChange={handleQueryChange}
                      query={query}
                    />
                    <Divider />
                    <OrderDetailsTable
                      count={filteredOrders.length} // Use filtered length
                      items={paginatedOrders}
                      page={page}
                      rowsPerPage={rowsPerPage}
                      onPageChange={handleChangePage}
                      onRowsPerPageChange={handleChangeRowsPerPage}
                      // changeStatus={handleStatusChange}
                      // updatingId={updatingId}
                    />
                  </Card>
                )
              }
              </Grid>
            </Grid>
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
