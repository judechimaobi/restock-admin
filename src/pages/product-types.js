import { useCallback, useEffect, useContext, useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { Avatar, Box, Button, Card, Container, Divider, Stack, Typography } from '@mui/material';
import { ProductsSearch } from 'src/sections/products/products-search';
import { ProductsTypesTable } from 'src/sections/products/products-types-table';
import { getProductTypesByProductId } from 'src/apis';
import { Add } from '@mui/icons-material';
import { Skeleton } from '@mui/material';
import Modal from '../components/modal';
import AddProductTypeForm from 'src/components/addProductTypeForm';

import { useLocation } from "react-router-dom";
import { AuthContext } from '../context/AuthContext';


const Page = () => {
  const { token } = useContext(AuthContext);
  const [openModal, setModalOpen] = useState(false);
  const [mode, setMode] = useState('table');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [productTypes, setProductTypes] = useState([]);
  const [loading, setLoading] = useState(true);

  const location = useLocation();
  const product = location.state?.product || {};

  // Fetch products
  useEffect(() => {
    const fetchProductTypes = async () => {
      try {
        const response = await getProductTypesByProductId(product.product_id);
        // console.log(response);
        setProductTypes(response);
      } catch (error) {
        console.error('Error fetching product types:', error);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchProductTypes();
  }, [product, token]);

  // Filter products based on search query
  const filteredProductTypes = useMemo(() => {
    return productTypes.filter((productType) =>
      productType.type_name.toLowerCase().includes(query.toLowerCase())
    );
  }, [query, productTypes]);

  // Get paginated data from filtered products
  const paginatedProductTypes = useMemo(() => {
    return filteredProductTypes.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  }, [filteredProductTypes, page, rowsPerPage]);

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
        <title>Product Types</title>
      </Helmet>
      <Box sx={{ flexGrow: 1, py: 8 }}>
        <Container maxWidth="xl">
          <Stack spacing={3}>
            <Stack alignItems="flex-start" direction="row" justifyContent="space-between" spacing={3}>
              <Typography variant="h4">Product Types</Typography>
              <Button
                color="primary"
                size="large"
                variant="contained"
                onClick={() => setModalOpen(true)}
              >
                <Add />
                Add types
              </Button>
            </Stack>
            <Stack alignItems="center" direction="row" spacing={2} sx={{ mb: 3 }}>
            <Avatar
              src={product.image_url || "/assets/placeholders/product-placeholder.png"}
              sx={{
                height: 100,
                width: 100,
                borderRadius: "12px", // Adjust for square or rounded corners
              }}
            />
              <div>
                <Typography color="inherit" variant="inherit" sx={{fontWeight: "bold"}}>#{product.product_id}</Typography>
                <Typography color="inherit" variant="inherit" sx={{fontWeight: "bold"}}>{product.name}</Typography>
                <Typography variant="body2" sx={{fontSize: 12, color: "gray"}}>{product.local_name}</Typography>
                <Typography sx={{fontSize: 12}}>{product.description}</Typography>
              </div>
            </Stack>
            {
              loading ? (
                <Card>
                  <Skeleton width="60%" />
                  <Skeleton width="100%" />
                  <Skeleton width="100%" />
                </Card>
              ) : (
                <Card>
                  <ProductsSearch
                    mode={mode}
                    onModeChange={handleModeChange}
                    onQueryChange={handleQueryChange}
                    query={query}
                  />
                  <Divider />
                  <ProductsTypesTable
                    count={filteredProductTypes.length}
                    items={paginatedProductTypes}
                    page={page}
                    rowsPerPage={rowsPerPage}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    loading={loading}
                    setProductTypes={setProductTypes}
                  />
                </Card>
              )
            }
          </Stack>

          {/* Add Product Modal */}
          <Modal
            title="Add New Product Type"
            open={openModal}
            onClose={() => setModalOpen(false)}
          >
            {/* <AddProductTypeForm onClose={() => setModalOpen(false)} productId={product.product_id} setProductTypes={setProductTypes} /> */}
            <AddProductTypeForm onClose={() => setModalOpen(false)} productId={product.product_id} />
          </Modal>
        </Container>
      </Box>
    </>
  );
};

export default Page;
