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
import UpdateCategoryForm from 'src/components/updateCategoryForm';
import { deleteCategory, toggleAvailability } from 'src/utils/products-api';
import ConfirmDialog from 'src/components/confirmDialog';

export const CategoriesTable = (props) => {
  const {
    count = 0,
    items = [],
    onPageChange = () => {},
    page = 0,
    rowsPerPage = 0,
    onRowsPerPageChange,
    setCategories,
  } = props;

  const navigate = useNavigate();
  const [openPopover, setOpenPopover] = useState(null);
  const [openModal, setModalOpen] = useState(false);
  const [openConfirmDialog, setConfirmDialogOpen] = useState(false);
  const [currentCategory, setCurrentCategory] = useState(null);

  const anchorRef = useRef(null);
  const [anchorEl, setAnchorEl] = useState(null);

  const [loadingToggleId, setLoadingToggleId] = useState(null);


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
    setCurrentCategory(category);
  };


  const confirmDelete = async (category) => {
    setCurrentCategory(category);
    setConfirmDialogOpen(true);
  };

  const handleDelete = async (category) => {
    try {
      await deleteCategory(category.category_id);
      toast.success("Category deleted successfully", {
        position: "top-center",
        autoClose: 5000,
      });
      // Remove the deleted category from the local state
      setOpenPopover(null);
      setCategories((prev) =>
        prev.filter((c) => c.category_id !== category.category_id)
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

  // const handleToggleAvailability = async (table, id) => {
  //   try {
  //     const result = await toggleAvailability(table, id);
  //     setCategories((prevCategories) =>
  //       prevCategories.map((c) =>
  //         c.category_id === id
  //           ? { ...c, availability: result.newAvailability }
  //           : c
  //       )
  //     );
  //   } catch (err) {
  //     console.error("Error toggling availability", err.message);
  //   }
  // };

  const handleToggleAvailability = async (table, id) => {
    try {
      setLoadingToggleId(id);
      const result = await toggleAvailability(table, id);
      setCategories((prev) =>
        prev.map((cat) =>
          cat.category_id === id
            ? { ...cat, availability: result.newAvailability }
            : cat
        )
      );
    } catch (err) {
      console.error("Toggle error:", err.message);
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
              <TableCell>Name</TableCell>
              <TableCell>Availability</TableCell>
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((category) => (
              <TableRow key={category.category_id}>
                {/* <TableCell>
                  <Link color="inherit" href="#" underline="none" variant="subtitle2">
                    #{category.category_id}
                  </Link>
                </TableCell> */}
                <TableCell>
                  <img
                    src={category.image_url}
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
                >
                  <Typography color="inherit" underline="none" variant="subtitle2">
                    {category.category_name}
                  </Typography>
                  <Typography underline="none" variant="caption" color="text.secondary">
                    {category.description}
                  </Typography>
                </TableCell>
                <TableCell align="right">
                  <Switch
                    key={category.category_id}
                    checked={!!category.availability}
                    onChange={() => handleToggleAvailability("categories", category.category_id)}
                    color="primary"
                    size="small"
                    disabled={loadingToggleId === category.category_id}
                    sx={{
                      display: loadingToggleId === category.category_id ? "none" : "inline-flex",
                    }}
                  />
                  {loadingToggleId === category.category_id && (
                    <CircularProgress
                      size={20}
                      sx={{ verticalAlign:"middle" }}
                    />
                  )}
                </TableCell>
                <TableCell align="right">
                  <IconButton
                    onClick={(e) => handleClickOpen(e, category.category_id)}
                    ref={anchorRef}
                    id={category.category_id}
                  >
                    <SvgIcon fontSize="small">
                      <EllipsisVerticalIcon />
                    </SvgIcon>
                  </IconButton>

                  <Popover
                    open={openPopover === category.category_id}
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
                      <MenuItem onClick={() => handleEdit(category)}>
                        <EditOutlined fontSize="small" sx={{ marginRight: 1 }} />
                        Edit
                      </MenuItem>
                      <MenuItem onClick={() => confirmDelete(category)}>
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
        title="Update Category"
        open={openModal}
        onClose={() => setModalOpen(false)}
      >
        <UpdateCategoryForm onClose={() => setModalOpen(false)} category={currentCategory} />
      </Modal>

      <ConfirmDialog
        open={openConfirmDialog}
        title="Delete Category"
        description={`Are you sure you want to delete this category?`}
        onClose={() => setConfirmDialogOpen(false)}
        onConfirm={() => handleDelete(currentCategory)}
      />
    </div>
  );
};

CategoriesTable.propTypes = {
  items: PropTypes.array,
  page: PropTypes.number,
  rowsPerPage: PropTypes.number,
  onPageChange: PropTypes.func,
  onRowsPerPageChange: PropTypes.func
};
