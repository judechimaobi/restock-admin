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

import { createCategory, getCategories } from '../utils/products-api'

const categoryOptions = ["Cereal", "Beverages", "Snacks", "Dairy"];

const CreateCategoryForm = ({ onClose }) => {
  const [preview, setPreview] = useState("");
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
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const formik = useFormik({
    initialValues: {
      categoryName: "",
      description: "",
      categoryImage: null, // Image file
    },
    validationSchema: Yup.object({
      categoryName: Yup.string().required("Product name is required"),
      description: Yup.string().required("Description is required"),
      categoryImage: Yup.mixed().required("Category image is required"),
    }),
    onSubmit: async (values, { setSubmitting, setErrors }) => {
      setUploading(true);
      try {
        await createCategory(values);
        // console.log(response);
        toast.success("Category created successfully!", {
          position: "top-center",
          autoClose: 5000,
        });
        
        onClose();
      } catch (error) {
        console.error("Error creating category:", error);
        toast.error(`Error creating category`, {
          position: "top-center",
          autoClose: 5000,
        });
        setErrors({ submit: "Failed to create category." });
      } finally {
        setUploading(false);
        setSubmitting(false);
      }
    },
  });

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));
    formik.setFieldValue("categoryImage", file);
  };


  // console.log(categories);

  return (
    <form onSubmit={formik.handleSubmit}>
      <Stack alignItems="center" direction="row" spacing={2} sx={{ mb: 3 }}>
        <Avatar
          src={preview || "/assets/avatars/landscape-placeholder.svg"}
          sx={{ height: 64, width: 64, borderRadius: '10px' }}
        />
        <div>
          <Button component="label" color="primary" variant="outlined" disabled={uploading}>
            {uploading ? "Uploading..." : "Upload Image"}
            <input type="file" accept="image/*" hidden onChange={handleImageUpload} />
          </Button>
        </div>
      </Stack>

      <Box>
        <Stack spacing={2}>
          <TextField
            error={Boolean(formik.touched.categoryName && formik.errors.categoryName)}
            fullWidth
            helperText={formik.touched.categoryName && formik.errors.categoryName}
            label="Category Name"
            name="categoryName"
            onBlur={formik.handleBlur}
            onChange={formik.handleChange}
            value={formik.values.categoryName}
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
            disabled={uploading || !formik.values.categoryImage}
          >
            {uploading ? "Processing..." : "Add Product"}
          </Button>
        </Box>
      </Box>
    </form>
  );
};

export default CreateCategoryForm;
