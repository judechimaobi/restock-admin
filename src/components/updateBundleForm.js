import { useState, useEffect, useMemo } from "react";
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

import { getCategories, updateBundle } from "../utils/products-api";

const UpdateBundleForm = ({ bundle, onClose }) => {
  const [preview, setPreview] = useState(bundle?.image_url || "");
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      bundleName: bundle?.bundle_name || "",
      description: bundle?.description || "",
      bundleImage: null,
    },
    validationSchema: Yup.object({
      bundleName: Yup.string().required("Bundle name is required"),
      description: Yup.string().required("Description is required"),
    }),
    onSubmit: async (values, { setSubmitting, setErrors }) => {
      setUploading(true);
      try {
        const updatedData = {
          bundleId: bundle.bundle_id,
          bundleName: values.bundleName,
          description: values.description,
          bundleImage: values.bundleImage,
        };

        // console.log("updatedData: ", updatedData); return;

        await updateBundle(updatedData);
        toast.success("Bundle updated successfully!", {
          position: "top-center",
          autoClose: 5000,
        });

        onClose();
      } catch (error) {
        console.error("Error updating bundle:", error);
        toast.error("Error updating bundle", {
          position: "top-center",
          autoClose: 5000,
        });
        setErrors({ submit: "Failed to update bundle." });
      } finally {
        setUploading(false);
        setSubmitting(false);
      }
    },
  });

  const hasChanged = useMemo(() => {
    return (
      formik.values.bundleName !== bundle?.bundle_name ||
      formik.values.description !== bundle.description ||
      !!formik.values.bundleImage
    );
  }, [formik.values, bundle]);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));
    formik.setFieldValue("bundleImage", file);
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
            error={Boolean(formik.touched.bundleName && formik.errors.bundleName)}
            fullWidth
            helperText={formik.touched.bundleName && formik.errors.bundleName}
            label="Bundle Name"
            name="bundleName"
            onBlur={formik.handleBlur}
            onChange={formik.handleChange}
            value={formik.values.bundleName}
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
            {uploading ? "Updating..." : "Update Bundle"}
          </Button>
        </Box>
      </Box>
    </form>
  );
};

export default UpdateBundleForm;
