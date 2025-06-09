import React, { useState, useRef } from "react";
import PropTypes from 'prop-types';
import { format } from 'date-fns';
import numeral from 'numeral';
import EllipsisVerticalIcon from '@heroicons/react/24/solid/EllipsisVerticalIcon';
import {
  Box,
  Button,
  Divider,
  IconButton,
  Link,
  Stack,
  SvgIcon,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
  Popover,
  MenuList,
  MenuItem,
  Switch,
  CircularProgress,
} from '@mui/material';
import { Scrollbar } from 'src/components/scrollbar';
import { EditOutlined, DeleteOutline } from '@mui/icons-material';
import { useNavigate } from "react-router-dom";
import { RemoveRedEye, RemoveRedEyeOutlined, SmartButtonOutlined } from '@mui/icons-material';
import ConfirmDialog from 'src/components/confirmDialog';
import { toast } from "react-toastify";
import { deleteProductType, toggleAvailability } from 'src/utils/products-api';
import UpdateProductTypeForm from 'src/components/updateProductTypeForm';
import Modal from '../../components/modal';
import { formatNaira } from "src/utils/helpers";

export const ProductsTypesTable = (props) => {
  const {
    count = 0,
    items = [],
    onPageChange = () => {},
    page = 0,
    rowsPerPage = 0,
    onRowsPerPageChange,
    setProductTypes,
  } = props;

    const [openModal, setModalOpen] = useState(false);
    const [openPopover, setOpenPopover] = useState(null);
    const [anchorEl, setAnchorEl] = useState(null);
    const [currentProductType, setCurrentProductType] = useState(null);
    const [openConfirmDialog, setConfirmDialogOpen] = useState(false);
    const anchorRef = useRef(null);
    const [loadingToggleId, setLoadingToggleId] = useState(null);
    
    const navigate = useNavigate();


    const handleEdit = (productType) => {
      setOpenPopover(null);
      setModalOpen(true);
      setCurrentProductType(productType);
    };

  const confirmDelete = async (productType) => {
    setCurrentProductType(productType);
    setConfirmDialogOpen(true);
  };
  
  const handleDelete = async (productType) => {
    try {
      await deleteProductType(productType.type_id);
      toast.success("Item deleted successfully", {
        position: "top-center",
        autoClose: 5000,
      });
      // Remove the deleted product type from the local state
      setOpenPopover(null);
      setProductTypes((prev) =>
        prev.filter((pt) => pt.type_id !== productType.type_id)
      );
    } catch (error) {
      console.error("Error deleting item:", error);
      toast.error("Error deleting item", {
        position: "top-center",
        autoClose: 5000,
      });
    } finally {
      setConfirmDialogOpen(false);
    }
  };
  

  const handleClickOpen = (event, typeId) => {
    if (openPopover === typeId) {
      setOpenPopover(null); // Close if the same product is clicked again
    } else {
      setOpenPopover(typeId);
      setAnchorEl(event.currentTarget); // Set the anchor element for the popover
    }
  };

  const handleClose = () => {
    setOpenPopover(null);
  };










  
  
  const handleToggleAvailability = async (table, id) => {
    try {
      setLoadingToggleId(id);
      const result = await toggleAvailability(table, id);
      setProductTypes((prevProductTypes) =>
        prevProductTypes.map((p) =>
          p.type_id === id
            ? { ...p, availability: result.newAvailability }
            : p
        )
      );
    } catch (err) {
      console.error("Error toggling availability", err.message);
    } finally {
      setLoadingToggleId(null);
    }
  };













  return (
    <div>
      <Scrollbar>
        <Table sx={{ minWidth: 800 }}>
          <TableHead>
            <TableRow>
              <TableCell>
                Id
              </TableCell>
              <TableCell>
                Image
              </TableCell>
              <TableCell>
                Name
              </TableCell>
              <TableCell>
                SKU
              </TableCell>
              <TableCell>
                Unit
              </TableCell>
              <TableCell>
                Price
              </TableCell>
              <TableCell>
                Discount
              </TableCell>
              <TableCell>
                Availability
              </TableCell>
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((productType) => {
              // console.log(product);

              return (
                <TableRow key={productType.type_id}>
                  <TableCell>
                    <Link
                      color="inherit"
                      href="#"
                      underline="none"
                      variant="subtitle2"
                    >
                      #{productType.type_id}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <img src={productType.image_url} width={40} height={40} style={{borderRadius: 5}} />
                  </TableCell>
                  <TableCell>
                    <Typography
                      color="inherit"
                      underline="none"
                      variant="subtitle2"
                      // onClick={() => navigate("/products/product-types", { state: { product } })}
                    >
                      {productType.type_name}
                    </Typography>
                    <Typography
                      color="text.secondary"
                      variant="inherit"
                      sx={{fontSize: 10}}
                    >
                      {productType.local_name}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    {productType.sku}
                  </TableCell>
                  <TableCell>
                    {productType.unit}
                  </TableCell>
                  <TableCell>
                    {formatNaira(productType.price)}
                  </TableCell>
                  <TableCell>
                    {productType.discount ? `${productType.discount}%` : "-"}
                  </TableCell>
                  {/* <TableCell align="right">
                    <Button
                      size="small"
                      variant="outlined"
                      // onClick={() => navigate("/products/product-types", { state: { product } })}
                      sx={{
                        color: "gray",
                        borderColor: "gray",
                        display: "flex",
                        alignItems: "center",
                        gap: 1, // Adds spacing between icon and text
                        padding: "4px 12px",
                        "&:hover": {
                          borderColor: "darkgray",
                          backgroundColor: "rgba(0, 0, 0, 0.04)",
                        },
                      }}
                    >
                      <RemoveRedEyeOutlined />
                      <Typography variant="body2" fontSize={12}>
                        Edit
                      </Typography>
                    </Button>
                  </TableCell> */}

                  <TableCell align="right">
                    <Switch
                      key={productType.type_id}
                      checked={!!productType.availability}
                      onChange={() => handleToggleAvailability("inventory", productType.type_id)}
                      color="primary"
                      size="small"
                      disabled={loadingToggleId === productType.type_id}
                      sx={{
                        display: loadingToggleId === productType.type_id ? "none" : "inline-flex",
                      }}
                    />
                    {loadingToggleId === productType.type_id && (
                      <CircularProgress
                        size={20}
                        sx={{ verticalAlign:"middle" }}
                      />
                    )}
                  </TableCell>
                  <TableCell align="right">
                    <IconButton onClick={(e) => handleClickOpen(e, productType.type_id)} ref={anchorRef}>
                      <SvgIcon fontSize="small">
                        <EllipsisVerticalIcon />
                      </SvgIcon>
                    </IconButton>

                    <Popover
                      open={openPopover === productType.type_id}
                      anchorEl={anchorEl}
                      onClose={handleClose}
                      anchorOrigin={{
                        vertical: "bottom",
                        horizontal: "right",
                      }}
                      transformOrigin={{
                        vertical: "top",
                        horizontal: "right",
                      }}
                      PaperProps={{
                        sx: {
                          width: 200,
                          padding: 2,
                        },
                      }}
                    >
                      <MenuList>
                        <MenuItem onClick={() => handleEdit(productType)}>
                          <EditOutlined fontSize="small" sx={{ marginRight: 1 }} />
                          Edit
                        </MenuItem>
                        <MenuItem onClick={() => confirmDelete(productType)}>
                          <DeleteOutline fontSize="small" sx={{ marginRight: 1 }} />
                          Delete
                        </MenuItem>
                      </MenuList>
                    </Popover>
                    
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Scrollbar>
      <Divider />
      <TablePagination
        rowsPerPageOptions={[5, 10, 25, 50]}
        component="div"
        count={count}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={onPageChange}
        onRowsPerPageChange={onRowsPerPageChange}
      />
      {/* Update product type Modal */}
      <Modal
        title="Update Product Type"
        open={openModal}
        onClose={() => setModalOpen(false)}
      >
        <UpdateProductTypeForm onClose={() => setModalOpen(false)} productType={currentProductType} />
      </Modal>

      <ConfirmDialog
        open={openConfirmDialog}
        title="Delete Product Type"
        description={`Are you sure you want to delete this item?`}
        onClose={() => setConfirmDialogOpen(false)}
        onConfirm={() => handleDelete(currentProductType)}
      />
    </div>
  );
};

ProductsTypesTable.propTypes = {
  items: PropTypes.array,
  page: PropTypes.number,
  rowsPerPage: PropTypes.number,
  onPageChange: PropTypes.func,
  onRowsPerPageChange: PropTypes.func
};
