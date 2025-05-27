import { useCallback, useEffect, useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { Avatar, Box, Button, Card, Container, Divider, Skeleton, Stack, SvgIcon, Typography, Unstable_Grid2 as Grid } from '@mui/material';
import { ProductsSearch } from 'src/sections/products/products-search';
import { ProductsTable } from 'src/sections/products/products-table';
import { CategoriesTable } from 'src/sections/products/categories-table';
import { CategoriesSearch } from 'src/sections/products/categories-search';
import { getProductsStats, getProducts, getCategories } from 'src/utils/products-api';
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
  const [categoriesMode, setCategoriesMode] = useState('table');
  const [query, setQuery] = useState('');
  const [categoriesQuery, setCategoriesQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [categoriesTablePage, setCategoriesTablePage] = useState(0);
  const [categoriesTableRowsPerPage, setCategoriesTableRowsPerPage] = useState(5);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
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

    fetchStats();
  }, []);


  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Filter products based on search query
  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [query, products]);

  // Get paginated data from filtered products
  const paginatedProducts = useMemo(() => {
    return filteredProducts.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  }, [filteredProducts, page, rowsPerPage]);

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












    // Fetch categories
    useEffect(() => {
      const fetchCategories = async () => {
        try {
          const data = await getCategories();
          setCategories(data);
        } catch (error) {
          console.error('Error fetching categories:', error);
        } finally {
          setLoadingCategories(false);
        }
      };
  
      fetchCategories();
    }, []);
  
    // Filter products based on search query
    const filteredCategories = useMemo(() => {
      return categories.filter((category) =>
        category.category_name.toLowerCase().includes(categoriesQuery.toLowerCase())
      );
    }, [categoriesQuery, categories]);
  
    // Get paginated data from filtered products
    const paginatedCategories = useMemo(() => {
      return filteredCategories.slice(categoriesTablePage * categoriesTableRowsPerPage, categoriesTablePage * categoriesTableRowsPerPage + categoriesTableRowsPerPage);
    }, [filteredCategories, categoriesTablePage, categoriesTableRowsPerPage]);


    const handleCategoriesModeChange = useCallback((event, value) => {
      if (value) {
        setCategoriesMode(value);
      }
    }, []);

    const handleCategoriesQueryChange = useCallback((value) => {
      setCategoriesQuery(value);
      setCategoriesTablePage(0); // Reset to first page when searching
    }, []);
  
    const handleChangeCategoriesPage = useCallback((event, newPage) => {
      setCategoriesTablePage(newPage);
    }, []);
  
    const handleChangeCategoriesRowsPerPage = useCallback((event) => {
      setCategoriesTableRowsPerPage(parseInt(event.target.value, 10));
      setCategoriesTablePage(0);
    }, []);


    // console.log("filteredCategories: ", filteredCategories);


  return (
    <>
      <Helmet>
        <title>Products</title>
      </Helmet>
      
      <Box sx={{ flexGrow: 1, py: 8 }}>
        <Container maxWidth="xl">
          <Stack spacing={3}>
            <Stack alignItems="flex-start" direction="row" justifyContent="space-between" spacing={3}>
              <Typography variant="h4">
                Products & Categories
              </Typography>
              <Stack alignItems="flex-start" direction="row" justifyContent="space-between" spacing={1}>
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
                        label='Categories'
                        value={stats.total_categories}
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
                        value={stats.total_products}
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
                        label='Product Types'
                        value={stats.total_product_types}
                      />
                    </Grid>
                  </>
                )
              }
              
            </Grid>
            <Grid container spacing={2}>
              {/* First section */}
              <Grid item xs={12} md={8} lg={8}>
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
                  <Card>
                    <Stack alignItems="flex-start" direction="row" justifyContent="space-between" paddingLeft={2} paddingTop={2}>
                      <Typography variant="h5">
                        Products table
                      </Typography>
                    </Stack>
                    <ProductsSearch
                      mode={mode}
                      onModeChange={handleModeChange}
                      onQueryChange={handleQueryChange}
                      query={query}
                    />
                    <Divider />
                    <ProductsTable
                      count={filteredProducts.length}
                      items={paginatedProducts}
                      page={page}
                      rowsPerPage={rowsPerPage}
                      onPageChange={handleChangePage}
                      onRowsPerPageChange={handleChangeRowsPerPage}
                      setProducts={setProducts}
                      categories={categories}
                    />
                  </Card>
                )}
              </Grid>

              {/* Second section */}
              <Grid item xs={12} md={4} lg={4}>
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
                  <Card>
                    <Stack alignItems="flex-start" direction="row" justifyContent="space-between" paddingLeft={2} paddingTop={2}>
                      <Typography variant="h5">
                        Categories table
                      </Typography>
                    </Stack>
                    <CategoriesSearch
                      mode={categoriesMode}
                      onModeChange={handleCategoriesModeChange}
                      onQueryChange={handleCategoriesQueryChange}
                      query={categoriesQuery}
                    />
                    <Divider />
                    <CategoriesTable
                      count={filteredCategories.length}
                      items={paginatedCategories}
                      page={categoriesTablePage}
                      rowsPerPage={categoriesTableRowsPerPage}
                      onPageChange={handleChangeCategoriesPage}
                      onRowsPerPageChange={handleChangeCategoriesRowsPerPage}
                      setCategories={setCategories}
                    />
                  </Card>
                )}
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
