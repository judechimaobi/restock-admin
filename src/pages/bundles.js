import { useCallback, useEffect, useContext, useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { Avatar, Box, Button, Card, Container, Divider, Skeleton, Stack, SvgIcon, Typography, Unstable_Grid2 as Grid } from '@mui/material';
import { ProductsSearch } from 'src/sections/products/products-search';
import { ProductsTable } from 'src/sections/products/products-table';
import { BundlesTable } from 'src/sections/products/bundles-table';
import { BundlesSearch } from 'src/sections/products/bundles-search';
import { getProductsStats, getBundles, } from 'src/apis';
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
import { People, Person3, VerifiedUser } from '@mui/icons-material';
import CreateBundleForm from 'src/components/createBundleForm';
import { AuthContext } from '../context/AuthContext';

const Page = () => {
  const { token } = useContext(AuthContext);
  const [openModal, setModalOpen] = useState(false);
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [mode, setMode] = useState('table');
  const [bundlesMode, setBundlesMode] = useState('table');
  const [query, setQuery] = useState('');
  const [categoriesQuery, setCategoriesQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [bundlesTablePage, setCategoriesTablePage] = useState(0);
  const [bundlesTableRowsPerPage, setBundlesTableRowsPerPage] = useState(5);
  const [bundles, setBundles] = useState([]);
  // const [categories, setCategories] = useState([]);
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingCategories, setLoadingCategories] = useState(true);




  // Fetch Stats
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getProductsStats();
        setStats(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchStats();
  }, [token]);


  // Fetch bundles
  useEffect(() => {
    const fetchBundles = async () => {
      try {
        const data = await getBundles();
        setBundles(data);
      } catch (error) {
        console.error('Error fetching bundles:', error);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchBundles();
  }, [token]);

  // Filter bundles based on search query
  const filteredBundles = useMemo(() => {
    return bundles.filter((bundle) =>
      bundle.bundle_name.toLowerCase().includes(query.toLowerCase())
    );
  }, [query, bundles]);

  // Get paginated data from filtered products
  const paginatedBundles = useMemo(() => {
    return filteredBundles.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  }, [filteredBundles, page, rowsPerPage]);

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












    // const handlebundlesModeChange = useCallback((event, value) => {
    //   if (value) {
    //     setBundlesMode(value);
    //   }
    // }, []);

    // const handlebundlesQueryChange = useCallback((value) => {
    //   setCategoriesQuery(value);
    //   setCategoriesTablePage(0); // Reset to first page when searching
    // }, []);
  
    // const handleChangeCategoriesPage = useCallback((event, newPage) => {
    //   setCategoriesTablePage(newPage);
    // }, []);
  
    // const handleChangeCategoriesRowsPerPage = useCallback((event) => {
    //   setCategoriesTableRowsPerPage(parseInt(event.target.value, 10));
    //   setCategoriesTablePage(0);
    // }, []);


    // console.log("filteredCategories: ", filteredCategories);


  return (
    <>
      <Helmet>
        <title>Bundles</title>
      </Helmet>
      
      <Box sx={{ flexGrow: 1, py: 8 }}>
        <Container maxWidth="xl">
          <Stack spacing={3}>
            <Stack alignItems="flex-start" direction="row" justifyContent="space-between" spacing={3}>
              <Typography variant="h4">
                Bundles
              </Typography>
              <Stack alignItems="flex-start" direction="row" justifyContent="space-between" spacing={1}>
                {/* <Button
                  color="primary"
                  size="medium"
                  variant="outlined"
                  onClick={() => setCategoryModalOpen(true)}
                >
                  <Add />
                  Create category
                </Button> */}
                <Button
                  color="primary"
                  size="medium"
                  variant="contained"
                  onClick={() => setModalOpen(true)}
                >
                  <Add />
                  Create bundle
                </Button>
              </Stack>
            </Stack>

            <Grid container spacing={3}>
              {
                loading ? (
                  <>
                    <Grid xs={12} md={4}>
                      <Skeleton width="40%" />
                      <Skeleton width="100%" />
                    </Grid>
                    {/* <Grid xs={12} md={4}>
                      <Skeleton width="40%" />
                      <Skeleton width="100%" />
                    </Grid>
                    <Grid xs={12} md={4}>
                      <Skeleton width="40%" />
                      <Skeleton width="100%" />
                    </Grid> */}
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
                        label='Bundles'
                        value={bundles?.length}
                      />
                    </Grid>
                  </>
                )
              }
              
            </Grid>
            <Grid container spacing={2}>
              {/* First section */}
              <Grid item xs={12} md={12} lg={12}>
                {loading ? (
                  <>
                    <Grid container spacing={2}>
                      <Grid item xs={12} md={8}>
                        <Skeleton width="100%" />
                        <Skeleton width="100%" />
                      </Grid>
                      <Grid item xs={12} md={2}>
                        <Skeleton width="100%" />
                        <Skeleton width="100%" />
                      </Grid>
                      <Grid item xs={12} md={2}>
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
                  <>
                    <Card>
                      <Stack alignItems="flex-start" direction="row" justifyContent="space-between" paddingLeft={2} paddingTop={2}>
                        <Typography variant="h5">
                          All Bundles
                        </Typography>
                      </Stack>
                      <BundlesSearch
                        mode={mode}
                        onModeChange={handleModeChange}
                        onQueryChange={handleQueryChange}
                        query={query}
                      />
                      <Divider />
                      <BundlesTable
                        count={filteredBundles.length}
                        items={paginatedBundles.reverse()}
                        page={page}
                        rowsPerPage={bundlesTableRowsPerPage}
                        onPageChange={handleChangePage}
                        onRowsPerPageChange={handleChangeRowsPerPage}
                        setBundles={setBundles}
                      />
                    </Card>
                  </>
                )}
              </Grid>
            </Grid>
          </Stack>

          {/* Add Product Modal */}
          <Modal
            title="Create bundle"
            open={openModal}
            onClose={() => setModalOpen(false)}
          >
            <CreateBundleForm onClose={() => setModalOpen(false)} />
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
