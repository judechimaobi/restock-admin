import { useCallback, useEffect, useContext, useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { Avatar, Box, Button, Card, Container, Divider, Stack, Typography } from '@mui/material';
import { ProductsSearch } from 'src/sections/products/products-search';
import { getBundleItemsByBundleId, getProductTypesByTypeId } from 'src/apis';
import { Add } from '@mui/icons-material';
import { Skeleton } from '@mui/material';
import Modal from '../components/modal';
import AddBundleItemsForm from 'src/components/addBundleItemsForm';
import { formatNaira } from 'src/utils/helpers';

import { useLocation } from "react-router-dom";
import { BundleItemsTable } from 'src/sections/products/bundle-items-table';

import { AuthContext } from '../context/AuthContext';

const Page = () => {
  const { token } = useContext(AuthContext);
  const [openModal, setModalOpen] = useState(false);
  const [mode, setMode] = useState('table');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [bundleItems, setBundleItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bundlePrice, setBundlePrice] = useState();

  const location = useLocation();
  const bundle = location.state?.bundle || {};

  // Fetch products
  useEffect(() => {
    const fetchBundleItems = async () => {
      try {
        const bundleItemsRes = await getBundleItemsByBundleId(bundle.bundle_id);
        // console.log("bundleItemsRes:", bundleItemsRes);
        setBundlePrice(bundleItemsRes.total_price);

        // Fetch product types for each item in parallel
        const productTypeResponses = await Promise.all(
          bundleItemsRes.items.map(item => getProductTypesByTypeId(item.type_id))
        );

        // Merge type_name into bundle items
        const enrichedItems = bundleItemsRes.items.map((item, index) => ({
          ...item,
          type_name: productTypeResponses[index]?.name || "Unknown",
        }));

        // console.log("Enriched Bundle Items:", enrichedItems);
        setBundleItems(enrichedItems);
      } catch (error) {
        console.error('Error fetching product types:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBundleItems();
  }, [bundle, token]);

  // Filter products based on search query
  const filteredBundleItems = useMemo(() => {
    // console.table("Bundle items: ", bundleItems);
    return bundleItems?.filter(item =>
      item?.type_name?.toLowerCase().includes(query.toLowerCase())
    );
  }, [query, bundleItems]);

  // Get paginated data from filtered products
  const paginatedBundleItems = useMemo(() => {
    return filteredBundleItems?.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  }, [filteredBundleItems, page, rowsPerPage]);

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
        <title>Bundle items</title>
      </Helmet>
      <Box sx={{ flexGrow: 1, py: 8 }}>
        <Container maxWidth="xl">
          <Stack spacing={3}>
            <Stack alignItems="flex-start" direction="row" justifyContent="space-between" spacing={3}>
              <Typography variant="h4">Bundle items</Typography>
              <Button
                color="primary"
                size="large"
                variant="contained"
                onClick={() => setModalOpen(true)}
              >
                <Add />
                Add item to bundle
              </Button>
            </Stack>
            <Stack alignItems="center" direction="row" spacing={2} sx={{ mb: 3 }}>
            <Avatar
              src={bundle.image_url || "/assets/placeholders/product-placeholder.png"}
              sx={{
                height: 100,
                width: 100,
                borderRadius: "12px",
              }}
            />
              <div>
                <Typography color="inherit" variant="inherit" sx={{fontWeight: "bold"}}>#{bundle.bundle_id}</Typography>
                <Typography color="inherit" variant="inherit" sx={{fontWeight: "bold"}}>{bundle.bundle_name}</Typography>
                <Typography sx={{fontSize: 12}}>{bundle.description}</Typography>
                <Typography color="inherit" variant="inherit" sx={{fontWeight: "bold", fontSize: 24}}>{formatNaira(bundlePrice)}</Typography>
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
                  <BundleItemsTable
                    count={filteredBundleItems?.length}
                    items={paginatedBundleItems.reverse()}
                    page={page}
                    rowsPerPage={rowsPerPage}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    loading={loading}
                    setBundleItems={setBundleItems}
                  />
                </Card>
              )
            }
          </Stack>

          {/* Add Product Modal */}
          <Modal
            title="Add New Bundle Items"
            open={openModal}
            onClose={() => setModalOpen(false)}
          >
            <AddBundleItemsForm onClose={() => setModalOpen(false)} bundleId={bundle.bundle_id} setBundleItems={setBundleItems} />
            {/* <AddBundleItemsForm onClose={() => setModalOpen(false)} productId={bundle.product_id} /> */}
          </Modal>
        </Container>
      </Box>
    </>
  );
};

export default Page;
