// const UpdateBundleItemForm = ({ onClose, productType, onUpdate }) => {
import { useState, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  Avatar,
  Box,
  Button,
  MenuItem,
  Stack,
  TextField,
  Typography,
  FormHelperText,
} from "@mui/material";

import { toast } from "react-toastify";
import { addBundleItem, updateBundleItem } from '../utils/products-api'

// console.log(units);

const UpdateBundleItemForm = ({ onClose, bundleItem, setBundleItems }) => {
  const [preview, setPreview] = useState(bundleItem?.image_url || "");
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);

  // console.log("bundleItem: ", bundleItem);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      bundleId: bundleItem.bundle_id,
      bundleItemId: bundleItem.bundle_item_id,
      quantity: bundleItem?.quantity,
    },
    validationSchema: Yup.object({
      quantity: Yup.string().required("Quantity is required"),
    }),
    onSubmit: async (values, { setSubmitting, setErrors }) => {
      setUploading(true);
      try {
        const updatedData = {
          bundleId: bundleItem.bundle_id,
          bundleItemId: bundleItem.bundle_item_id,
          quantity: values.quantity,
        };
        // console.log("updatedData: ", updatedData); return;
        await updateBundleItem(updatedData);
        toast.success("Bundle item updated successfully!", {
          position: "top-center",
          autoClose: 5000,
        });
        onClose();
      } catch (error) {
        console.error("Error updating bundle item:", error);
        toast.error("Error updating bundle item", {
          position: "top-center",
          autoClose: 5000,
        });
        setErrors({ submit: "Failed to update bundle item." });
      } finally {
        setUploading(false);
        setSubmitting(false);
      }
    },
  });

  // console.log(items);

  return (
    <form onSubmit={formik.handleSubmit}>
      <Box>
      <Stack spacing={2}>
          <Typography color="inherit" variant="inherit" sx={{fontWeight: "bold"}}>{bundleItem.product_name}</Typography>
          <TextField
            type="number" // restricts input to numbers
            error={Boolean(formik.touched.quantity && formik.errors.quantity)}
            helperText={formik.touched.quantity && formik.errors.quantity}
            label="Quantity"
            name="quantity"
            onBlur={formik.handleBlur}
            onChange={formik.handleChange}
            value={formik.values.quantity}
            fullWidth
          />
        </Stack>

        {formik.errors.submit && (
          <FormHelperText error sx={{ mt: 3 }}>
            {formik.errors.submit}
          </FormHelperText>
        )}

        <Box sx={{ mt: 3 }}>
          <Button
            color="primary"
            size="large"
            type="submit"
            variant="contained"
            disabled={uploading || !formik.values.quantity}
          >
            {uploading ? "Processing..." : "Update Item"}
          </Button>
        </Box>
      </Box>
    </form>
  );
};

export default UpdateBundleItemForm;
