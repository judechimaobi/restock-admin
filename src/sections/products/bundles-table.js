import PropTypes from 'prop-types';
import { useState, useRef } from 'react';
import EllipsisVerticalIcon from '@heroicons/react/24/solid/EllipsisVerticalIcon';
import {
  Divider,
  IconButton,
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
import { toast } from "react-toastify";
import { Scrollbar } from 'src/components/scrollbar';
import { EditOutlined, DeleteOutline } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

import Modal from '../../components/modal';
import UpdateBundleForm from 'src/components/updateBundleForm';
import { deleteBundleItem, deleteCategory, toggleAvailability } from 'src/utils/products-api';
import ConfirmDialog from 'src/components/confirmDialog';

export const BundlesTable = (props) => {
  const {
    count = 0,
    items = [],
    onPageChange = () => {},
    page = 0,
    rowsPerPage = 0,
    onRowsPerPageChange,
    setBundles,
  } = props;

  const navigate = useNavigate();
  const [openPopover, setOpenPopover] = useState(null);
  const [openModal, setModalOpen] = useState(false);
  const [openConfirmDialog, setConfirmDialogOpen] = useState(false);
  const [currentBundle, setCurrentBundle] = useState(null);
    const [loadingToggleId, setLoadingToggleId] = useState(null);

  const anchorRef = useRef(null);
  const [anchorEl, setAnchorEl] = useState(null);

  const handleClickOpen = (event, categoryId) => {
    if (openPopover === categoryId) {
      setOpenPopover(null);
    } else {
      setOpenPopover(categoryId);
      setAnchorEl(event.currentTarget);
    }
  };

  const handleClose = () => {
    setOpenPopover(null);
  };

  const handleEdit = (category) => {
    setOpenPopover(null);
    setModalOpen(true);
    setCurrentBundle(category);
  };


  const confirmDelete = async (category) => {
    setCurrentBundle(category);
    setConfirmDialogOpen(true);
  };

  const handleDelete = async (bundle) => {
    try {
      await deleteBundleItem(bundle.bundle_id);
      toast.success("Category deleted successfully", {
        position: "top-center",
        autoClose: 5000,
      });
      // Remove the deleted category from the local state
      setOpenPopover(null);
      setBundles((prev) =>
        prev.filter((c) => c.bundle_id !== bundle.bundle_id)
      );
    } catch (error) {
      console.error("Error deleting category:", error);
      toast.error("Error deleting category", {
        position: "top-center",
        autoClose: 5000,
      });
    } finally {
      setConfirmDialogOpen(false);
    }
  };

  const handleToggleAvailability = async (table, id) => {
    try {
      setLoadingToggleId(id);
      const result = await toggleAvailability(table, id);
      setBundles((prevBundles) =>
        prevBundles.map((b) =>
          b.bundle_id === id
            ? { ...b, availability: result.newAvailability }
            : b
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
        <Table sx={{ minWidth: 300 }}>
          <TableHead>
            <TableRow>
              {/* <TableCell>Id</TableCell> */}
              <TableCell>Image</TableCell>
              <TableCell>Details</TableCell>
              <TableCell />
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((bundle) => (
              <TableRow key={bundle.bundle_id}>
                {/* <TableCell>
                  <Link color="inherit" href="#" underline="none" variant="subtitle2">
                    #{category.category_id}
                  </Link>
                </TableCell> */}
                <TableCell>
                  <img
                    src={bundle.image_url}
                    width={40}
                    height={40}
                    style={{ borderRadius: 5 }}
                  />
                </TableCell>
                <TableCell
                  color="inherit"
                  underline="none"
                  variant="subtitle2"
                  sx={{ cursor: "pointer" }}
                  onClick={() => navigate("/bundles/bundle-details", { state: { bundle } })}
                >
                  <Typography color="inherit" underline="none" variant="subtitle2">
                    {bundle.bundle_name}
                  </Typography>
                  <Typography underline="none" variant="caption" color="text.secondary">
                    {bundle.description}
                  </Typography>
                </TableCell>
                <TableCell align="right">
                  <Switch
                    key={bundle.bundle_id}
                    checked={!!bundle.availability}
                    onChange={() => handleToggleAvailability("bundles", bundle.bundle_id)}
                    color="primary"
                    size="small"
                    disable={loadingToggleId === bundle.bundle_id}
                    sx={{
                      display: loadingToggleId === bundle.bundle_id ? "none" : "inline-flex",
                    }}
                    
                  />
                  {loadingToggleId === bundle.bundle_id && (
                    <CircularProgress
                      size={20}
                      sx={{ verticalAlign:"middle" }}
                    />
                  )}
                </TableCell>
                <TableCell align="right">
                  <IconButton
                    onClick={(e) => handleClickOpen(e, bundle.bundle_id)}
                    ref={anchorRef}
                    id={bundle.bundle_id}
                  >
                    <SvgIcon fontSize="small">
                      <EllipsisVerticalIcon />
                    </SvgIcon>
                  </IconButton>

                  <Popover
                    open={openPopover === bundle.bundle_id}
                    // anchorEl={anchorRef.current}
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
                      <MenuItem onClick={() => handleEdit(bundle)}>
                        <EditOutlined fontSize="small" sx={{ marginRight: 1 }} />
                        Edit
                      </MenuItem>
                      {/* <MenuItem onClick={() => confirmDelete(bundle)}>
                        <DeleteOutline fontSize="small" sx={{ marginRight: 1 }} />
                        Delete
                      </MenuItem> */}
                    </MenuList>
                  </Popover>
                </TableCell>
              </TableRow>
            ))}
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

      {/* Update Category Modal */}
      <Modal
        title="Update Bundle"
        open={openModal}
        onClose={() => setModalOpen(false)}
      >
        <UpdateBundleForm onClose={() => setModalOpen(false)} bundle={currentBundle} />
      </Modal>

      <ConfirmDialog
        open={openConfirmDialog}
        title="Delete Bundle"
        description={`Are you sure you want to delete this bundle?`}
        onClose={() => setConfirmDialogOpen(false)}
        onConfirm={() => handleDelete(currentBundle)}
      />
    </div>
  );
};

BundlesTable.propTypes = {
  items: PropTypes.array,
  page: PropTypes.number,
  rowsPerPage: PropTypes.number,
  onPageChange: PropTypes.func,
  onRowsPerPageChange: PropTypes.func
};
