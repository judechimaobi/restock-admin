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

import { addProduct, createBundle, getCategories } from '../utils/products-api'



const CreateBundleForm = ({ onClose }) => {
  const [preview, setPreview] = useState("");
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);


  const formik = useFormik({
    initialValues: {
      bundleImage: null,
      name: "",
      description: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Bundle name is required"),
      description: Yup.string().required("Description is required"),
      bundleImage: Yup.mixed().required("Bundle image is required"),
    }),
    onSubmit: async (values, { setSubmitting, setErrors }) => {
      setUploading(true);
      // return;
      try {
        const response = await createBundle(values);
        console.log(response);
        toast.success("Bundle added successfully!", {
          position: "top-center",
          autoClose: 5000,
        });
        
        onClose();
      } catch (error) {
        console.error("Error adding bundle:", error);
        toast.error(`Error adding bundle`, {
          position: "top-center",
          autoClose: 5000,
        });
        setErrors({ submit: "Failed to add bundle" });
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
    formik.setFieldValue("bundleImage", file);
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
            label="Bundle Name"
            name="name"
            onBlur={formik.handleBlur}
            onChange={formik.handleChange}
            value={formik.values.name}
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
            disabled={uploading || !formik.values.bundleImage}
          >
            {uploading ? "Processing..." : "Create Bundle"}
          </Button>
        </Box>
      </Box>
    </form>
  );
};

export default CreateBundleForm;
