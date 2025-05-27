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

import { addBundleItem, getCategories } from '../utils/products-api'

import ProductTypeSelector from "./productTypeSelector";

// console.log(units);

const AddBundleItemsForm = ({ onClose, bundleId, setBundleItems }) => {
  const [preview, setPreview] = useState("");
  const [uploading, setUploading] = useState(false);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);


  const formik = useFormik({
    initialValues: {
      bundle_id: bundleId,
      name: "",
      type_id: "",
      quantity: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      quantity: Yup.string().required("Quantity is required"),
    }),
    onSubmit: async (values, { setSubmitting, setErrors }) => {
      setUploading(true);
      try {

        const newBundleItem = await addBundleItem(values);
        console.log(newBundleItem);
        
        // Update the list of items in the parent component
        setBundleItems((prev) => [...prev, newBundleItem]);
        toast.success("Item added successfully!", {
          position: "top-center",
          autoClose: 5000,
        });
        
        onClose();
      } catch (error) {
        console.error("Error adding product:", error);
        toast.error(`Error adding product`, {
          position: "top-center",
          autoClose: 5000,
        });
        setErrors({ submit: "Failed to add product" });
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

        <ProductTypeSelector formik={formik} />

        <Stack direction="row" spacing={2}>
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
            disabled={uploading || !formik.values.name || !formik.values.quantity}
          >
            {uploading ? "Processing..." : "Add Item"}
          </Button>
        </Box>
      </Box>
    </form>
  );
};

export default AddBundleItemsForm;
