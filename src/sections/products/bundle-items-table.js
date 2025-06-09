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
  MenuItem
} from '@mui/material';
import { Scrollbar } from 'src/components/scrollbar';
import { EditOutlined, DeleteOutline, CheckCircle } from '@mui/icons-material';
import { useNavigate } from "react-router-dom";
import ConfirmDialog from 'src/components/confirmDialog';
import { toast } from "react-toastify";
import { deleteBundleItem } from 'src/utils/products-api';
import UpdateBundleItemForm from 'src/components/updateBundleItemForm';
import Modal from '../../components/modal';
import { formatNaira } from "src/utils/helpers";

export const BundleItemsTable = (props) => {
  const {
    count = 0,
    items = [],
    onPageChange = () => {},
    page = 0,
    rowsPerPage = 0,
    onRowsPerPageChange,
    setBundleItems,
  } = props;

    const [openModal, setModalOpen] = useState(false);
    const [openPopover, setOpenPopover] = useState(null);
    const [anchorEl, setAnchorEl] = useState(null);
    const [currentBundleItem, setCurrentBundleItem] = useState(null);
    const [openConfirmDialog, setConfirmDialogOpen] = useState(false);
    const anchorRef = useRef(null);
    
    const navigate = useNavigate();

    const handleEdit = (bundleItem) => {
      setOpenPopover(null);
      setModalOpen(true);
      setCurrentBundleItem(bundleItem);
    };

  const confirmDelete = async (bundleItem) => {
    setCurrentBundleItem(bundleItem);
    setConfirmDialogOpen(true);
  };
  
  const handleDelete = async (bundleItem) => {
    try {
      await deleteBundleItem(bundleItem.bundle_item_id);
      toast.success("Item deleted successfully", {
        position: "top-center",
        autoClose: 5000,
      });
      // Remove the deleted Bundle item from the local state
      setOpenPopover(null);
      setBundleItems((prev) =>
        prev.filter((pt) => pt.bundle_item_id !== bundleItem.bundle_item_id)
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
      setOpenPopover(null); // Close if the same item is clicked again
    } else {
      setOpenPopover(typeId);
      setAnchorEl(event.currentTarget); // Set the anchor element for the popover
    }
  };

  const handleClose = () => {
    setOpenPopover(null);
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
                Quantity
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
              {/* <TableCell /> */}
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((bundleItem) => {
              // console.log(product);

              return (
                <TableRow key={bundleItem.type_id}>
                  <TableCell>
                    <Link
                      color="inherit"
                      underline="none"
                      variant="subtitle2"
                    >
                      #{bundleItem.type_id}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <img src={bundleItem.image_url} width={40} height={40} style={{borderRadius: 5}} />
                  </TableCell>
                  <TableCell>
                    <Typography
                      color="inherit"
                      underline="none"
                      variant="subtitle2"
                      // onClick={() => navigate("products/product-types", { state: { product } })}
                    >
                      {bundleItem.product_name}
                    </Typography>
                    <Typography
                      color="text.secondary"
                      variant="inherit"
                      sx={{fontSize: 10}}
                    >
                      {bundleItem.local_name}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    {bundleItem.quantity} {parseInt(bundleItem.quantity) === 1 ? bundleItem.unit : `${bundleItem.unit}s`}
                  </TableCell>
                  <TableCell>
                    {formatNaira(bundleItem.product_price)}
                  </TableCell>
                  <TableCell>
                    {bundleItem.discount ? `${bundleItem.discount}%` : "-"}
                  </TableCell>
                  <TableCell>
                    {bundleItem.availability === 1 ? <CheckCircle color="success" /> : "Not available"}
                  </TableCell>
                  <TableCell align="right">
                    <IconButton onClick={(e) => handleClickOpen(e, bundleItem.type_id)} ref={anchorRef}>
                      <SvgIcon fontSize="small">
                        <EllipsisVerticalIcon />
                      </SvgIcon>
                    </IconButton>

                    <Popover
                      open={openPopover === bundleItem.type_id}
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
                        <MenuItem onClick={() => handleEdit(bundleItem)}>
                          <EditOutlined fontSize="small" sx={{ marginRight: 1 }} />
                          Edit
                        </MenuItem>
                        <MenuItem onClick={() => confirmDelete(bundleItem)}>
                          <DeleteOutline fontSize="small" sx={{ marginRight: 1 }} />
                          Remove item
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
      {/* Update Bundle Item Modal */}
      <Modal
        title="Update Bundle Item"
        open={openModal}
        onClose={() => setModalOpen(false)}
      >
        <UpdateBundleItemForm onClose={() => setModalOpen(false)} bundleItem={currentBundleItem} />
      </Modal>

      <ConfirmDialog
        open={openConfirmDialog}
        title="Delete Product Type"
        description={`Are you sure you want to delete this item?`}
        onClose={() => setConfirmDialogOpen(false)}
        onConfirm={() => handleDelete(currentBundleItem)}
      />
    </div>
  );
};

BundleItemsTable.propTypes = {
  items: PropTypes.array,
  page: PropTypes.number,
  rowsPerPage: PropTypes.number,
  onPageChange: PropTypes.func,
  onRowsPerPageChange: PropTypes.func
};
