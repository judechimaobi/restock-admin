import { useState, useEffect, useContext } from "react";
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
import { addProduct, getCategories } from 'src/apis'
import { AuthContext } from '../context/AuthContext';


const AddProductForm = ({ onClose }) => {
  const { token } = useContext(AuthContext);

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
  }, [token]);

  const formik = useFormik({
    initialValues: {
      productImage: null, // Image file
      name: "",
      localName: "",
      description: "",
      category_id: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Product name is required"),
      description: Yup.string().required("Description is required"),
      category_id: Yup.string().required("Select a category"),
      productImage: Yup.mixed().required("Product image is required"),
    }),
    onSubmit: async (values, { setSubmitting, setErrors }) => {
      setUploading(true);
      try {
        await addProduct(values);
        // console.log(response);
        toast.success("Product added successfully!", {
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

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));
    formik.setFieldValue("productImage", file);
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
            {categories.map((category, index) => (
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
            disabled={uploading || !formik.values.productImage}
          >
            {uploading ? "Processing..." : "Add Product"}
          </Button>
        </Box>
      </Box>
    </form>
  );
};

export default AddProductForm;
