import { useState, useEffect, useMemo } from "react";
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
  ActivityIndicator,
  FormHelperText,
} from "@mui/material";

import { toast } from "react-toastify";

import { getCategories, updateProduct } from "../utils/products-api";

const UpdateProductForm = ({ product, onClose }) => {
  const [preview, setPreview] = useState(product?.image_url || "");
  const [uploading, setUploading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (error) {
        console.error("Error fetching categories:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      productImage: null,
      name: product?.name || "",
      localName: product?.local_name || "",
      description: product?.description || "",
      category_id: product?.category_id || "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Product name is required"),
      description: Yup.string().required("Description is required"),
      category_id: Yup.string().required("Select a category"),
    }),
    onSubmit: async (values, { setSubmitting, setErrors }) => {
      setUploading(true);
      try {
        const updatedData = {
          ...values,
          productId: product.product_id,
        };

        // console.log(updatedData);
        // return;

        await updateProduct(updatedData);
        toast.success("Product updated successfully!", {
          position: "top-center",
          autoClose: 5000,
        });

        onClose();
      } catch (error) {
        console.error("Error updating product:", error);
        toast.error("Error updating product", {
          position: "top-center",
          autoClose: 5000,
        });
        setErrors({ submit: "Failed to update product" });
      } finally {
        setUploading(false);
        setSubmitting(false);
      }
    },
  });

  const hasChanged = useMemo(() => {
    return (
      formik.values.name !== product.name ||
      formik.values.localName !== product.localName ||
      formik.values.description !== product.description ||
      formik.values.category_id !== product.category_id ||
      !!formik.values.productImage
    );
  }, [formik.values, product]);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));
    formik.setFieldValue("productImage", file);
  };

  return (
    <form onSubmit={formik.handleSubmit}>
      <Stack alignItems="center" direction="row" spacing={2} sx={{ mb: 3 }}>
        <Avatar
          src={preview || "/assets/avatars/landscape-placeholder.svg"}
          sx={{ height: 64, width: 64, borderRadius: "10px" }}
        />
        <div>
          <Button component="label" color="primary" variant="outlined" disabled={uploading}>
            {uploading ? "Uploading..." : "Change Image"}
            <input type="file" accept="image/*" hidden onChange={handleImageUpload} />
          </Button>
        </div>
      </Stack>

      <Box>
        <Stack spacing={2}>
          <TextField
            error={Boolean(formik.touched.name && formik.errors.name)}
            fullWidth
            helperText={formik.touched.name && formik.errors.name}
            label="Product Name"
            name="name"
            onBlur={formik.handleBlur}
            onChange={formik.handleChange}
            value={formik.values.name}
          />

          <TextField
            error={Boolean(formik.touched.localName && formik.errors.localName)}
            fullWidth
            helperText={formik.touched.localName && formik.errors.localName}
            label="Local Name"
            name="localName"
            onBlur={formik.handleBlur}
            onChange={formik.handleChange}
            value={formik.values.localName}
          />

          <TextField
            error={Boolean(formik.touched.description && formik.errors.description)}
            fullWidth
            helperText={formik.touched.description && formik.errors.description}
            label="Description"
            name="description"
            onBlur={formik.handleBlur}
            onChange={formik.handleChange}
            multiline
            rows={3}
            value={formik.values.description}
          />

          <TextField
            error={Boolean(formik.touched.category_id && formik.errors.category_id)}
            fullWidth
            helperText={formik.touched.category_id && formik.errors.category_id}
            label="Category"
            name="category_id"
            onBlur={formik.handleBlur}
            onChange={formik.handleChange}
            select
            value={formik.values.category_id}
          >
            {categories.map((category) => (
              <MenuItem key={category.category_id} value={category.category_id}>
                {category.category_name}
              </MenuItem>
            ))}
          </TextField>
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
            disabled={uploading || !hasChanged}
          >
            {uploading ? "Updating..." : "Update Product"}
          </Button>
        </Box>
      </Box>
    </form>
  );
};

export default UpdateProductForm;
