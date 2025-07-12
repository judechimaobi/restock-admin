import { useState, useEffect, useContext, useMemo } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  Avatar,
  Box,
  Button,
  Stack,
  TextField,
  FormHelperText,
} from "@mui/material";
import { toast } from "react-toastify";

import { getCategories, updateCategory } from "src/apis";
import { AuthContext } from '../context/AuthContext';


const UpdateCategoryForm = ({ category, onClose }) => {
  const { token } = useContext(AuthContext);
  const [preview, setPreview] = useState(category?.image_url || "");
  const [uploading, setUploading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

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

    if (token) fetchCategories();
  }, [token]);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      categoryName: category?.category_name || "",
      description: category?.description || "",
      categoryImage: null,
    },
    validationSchema: Yup.object({
      categoryName: Yup.string().required("Category name is required"),
      description: Yup.string().required("Description is required"),
    }),
    onSubmit: async (values, { setSubmitting, setErrors }) => {
      setUploading(true);
      try {
        const updatedData = {
          categoryId: category.category_id,
          categoryName: values.categoryName,
          description: values.description,
          categoryImage: values.categoryImage,
        };

        // console.log("updatedData: ", updatedData); return;

        await updateCategory(updatedData);
        toast.success("Category updated successfully!", {
          position: "top-center",
          autoClose: 5000,
        });

        onClose();
      } catch (error) {
        console.error("Error updating category:", error);
        toast.error("Error updating category", {
          position: "top-center",
          autoClose: 5000,
        });
        setErrors({ submit: "Failed to update category." });
      } finally {
        setUploading(false);
        setSubmitting(false);
      }
    },
  });

  const hasChanged = useMemo(() => {
    return (
      formik.values.categoryName !== category.name ||
      formik.values.description !== category.description ||
      !!formik.values.categoryImage
    );
  }, [formik.values, category]);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));
    formik.setFieldValue("categoryImage", file);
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
            disabled={uploading || !hasChanged}
          >
            {uploading ? "Updating..." : "Update Category"}
          </Button>
        </Box>
      </Box>
    </form>
  );
};

export default UpdateCategoryForm;
