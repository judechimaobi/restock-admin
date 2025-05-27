import React, { useState, useRef } from "react";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import { RemoveRedEyeOutlined, EditOutlined, DeleteOutline,  } from "@mui/icons-material";
import EllipsisVerticalIcon from '@heroicons/react/24/solid/EllipsisVerticalIcon';
import {
  Button,
  Typography,
  MenuList,
  MenuItem,
  TableCell,
  TableRow,
  TableHead,
  TableBody,
  Table,
  TablePagination,
  Avatar,
  Popover,
  IconButton,
  SvgIcon,
} from "@mui/material";
import { Scrollbar } from 'src/components/scrollbar';
import { toast } from "react-toastify";
import Modal from '../../components/modal';
import UpdateProductForm from 'src/components/updateProductForm';
import { deleteProduct } from 'src/utils/products-api';
import ConfirmDialog from 'src/components/confirmDialog';

export const ProductsTable = (props) => {
  const [openModal, setModalOpen] = useState(false);
  const [openPopover, setOpenPopover] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [openConfirmDialog, setConfirmDialogOpen] = useState(false);
  
  const anchorRef = useRef(null);
  const navigate = useNavigate();

  const {
    items = [],
    count = 0,
    page = 0,
    rowsPerPage = 0,
    onPageChange = () => {},
    onRowsPerPageChange,
    setProducts,
    categories,
  } = props;


  const handleClickOpen = (event, productId) => {
    if (openPopover === productId) {
      setOpenPopover(null); // Close if the same product is clicked again
    } else {
      setOpenPopover(productId);
      setAnchorEl(event.currentTarget); // Set the anchor element for the popover
    }
  };

  const handleClose = () => {
    setOpenPopover(null);
  };

  const handleEdit = (product) => {
    setOpenPopover(null);
    setModalOpen(true);
    setCurrentProduct(product);
  };

  const confirmDelete = async (product) => {
    setCurrentProduct(product);
    setConfirmDialogOpen(true);
  };

  const handleDelete = async (product) => {
    try {
      await deleteProduct(product.product_id);
      toast.success("Product deleted successfully", {
        position: "top-center",
        autoClose: 5000,
      });
      // Remove the deleted product from the local state
      setOpenPopover(null);
      setProducts((prev) =>
        prev.filter((c) => c.product_id !== product.product_id)
      );
    } catch (error) {
      console.error("Error deleting product:", error);
      toast.error("Error deleting product", {
        position: "top-center",
        autoClose: 5000,
      });
    } finally {
      setConfirmDialogOpen(false);
    }
  };



  return (
    <div>
      <Scrollbar>
        <Table sx={{ minWidth: 400 }}>
          <TableHead>
            <TableRow>
              {/* <TableCell>Id</TableCell> */}
              <TableCell>Image</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Category</TableCell>
              <TableCell />
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((product) => (
              <TableRow key={product.product_id}>
                {/* <TableCell>
                  <Typography variant="subtitle2">#{product.product_id}</Typography>
                </TableCell> */}
                <TableCell>
                  <Avatar src={product.image_url} alt={product.name} sx={{ width: 40, height: 40 }} />
                </TableCell>
                <TableCell
                  sx={{ cursor: "pointer" }}
                  onClick={() => navigate("/products/product-types", { state: { product } })}
                >
                  <Typography variant="subtitle2">{product.name}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {product.local_name}
                  </Typography>
                </TableCell>
                <TableCell>{product.description}</TableCell>
                <TableCell>{categories.map((category) => (category.category_id === product.category_id) ? category.category_name : "")}</TableCell>
                <TableCell align="right">
                  <Button
                    size="small"
                    variant="outlined"
                    // onClick={(e) => handleClickOpen(e, product.product_id)}
                    onClick={() => navigate("/products/product-types", { state: { product } })}
                    sx={{
                      color: "gray",
                      borderColor: "gray",
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      padding: "4px 12px",
                      "&:hover": {
                        borderColor: "darkgray",
                        backgroundColor: "rgba(0, 0, 0, 0.04)",
                      },
                    }}
                  >
                    <RemoveRedEyeOutlined />
                    <Typography variant="body2" fontSize={12}>
                      View types
                    </Typography>
                  </Button>
                </TableCell>
                <TableCell align="right">
                  <IconButton onClick={(e) => handleClickOpen(e, product.product_id)} ref={anchorRef}>
                    <SvgIcon fontSize="small">
                      <EllipsisVerticalIcon />
                    </SvgIcon>
                  </IconButton>

                  <Popover
                    open={openPopover === product.product_id}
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
                      <MenuItem onClick={() => handleEdit(product)}>
                        <EditOutlined fontSize="small" sx={{ marginRight: 1 }} />
                        Edit
                      </MenuItem>
                      <MenuItem onClick={() => confirmDelete(product)}>
                        <DeleteOutline fontSize="small" sx={{ marginRight: 1 }} />
                        Delete
                      </MenuItem>
                    </MenuList>
                  </Popover>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Scrollbar>
      <TablePagination
        rowsPerPageOptions={[5, 10, 25, 50]}
        component="div"
        count={count}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={onPageChange}
        onRowsPerPageChange={onRowsPerPageChange}
      />

      {/* Edit Product Modal */}
      <Modal
        title="Update Product"
        open={openModal}
        onClose={() => setModalOpen(false)}
      >
        <UpdateProductForm onClose={() => setModalOpen(false)} product={currentProduct} />
      </Modal>
      
        {/* Confirm Delete Dialog */}
      <ConfirmDialog
        open={openConfirmDialog}
        title="Delete Product"
        description={`Are you sure you want to delete this product?`}
        onClose={() => setConfirmDialogOpen(false)}
        onConfirm={() => handleDelete(currentProduct)}
      />
    </div>
  );
};

ProductsTable.propTypes = {
  items: PropTypes.array,
  count: PropTypes.number,
  page: PropTypes.number,
  rowsPerPage: PropTypes.number,
  onPageChange: PropTypes.func,
  onRowsPerPageChange: PropTypes.func,
};
