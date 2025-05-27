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

import { addProductTypes, getCategories } from '../utils/products-api'

const units = [
  "Bag",
  "Barrel",
  "Block",
  "Bottle",
  "Box",
  "Bunch",
  "Bushel",
  "Bundle",
  "Can",
  "Carton",
  "Centiliter",
  "Clove",
  "Conga",
  "Cup",
  "Dispenser",
  "Drop",
  "Drum",
  "Gallons",
  "Gram",
  "Head",
  "Jar",
  "Kilogram",
  "Liter",
  "Loaf",
  "Milligram",
  "Milliliter",
  "Mudu",
  "Ounce",
  "Pack",
  "Painter",
  "Peck",
  "Pint",
  "Pound",
  "Quart",
  "Sachet",
  "Slice",
  "Stalk",
  "Stick",
  "Tablespoon",
  "Teaspoon",
  "Tin",
  "Ton",
  "Tray",
  "Wrap"
];

// console.log(units);


const AddProductTypeForm = ({ onClose, productId, setProductTypes }) => {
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
      product_id: productId,
      productImage: null, // Image file
      name: "",
      localName: "",
      unit: "",
      price: "",
    },
    validationSchema: Yup.object({
      productImage: Yup.mixed().required("Product image is required"),
      name: Yup.string().required("Name is required"),
      unit: Yup.string().required("Select a unit"),
      price: Yup.string().required("Price is required"),
    }),
    onSubmit: async (values, { setSubmitting, setErrors }) => {
      setUploading(true);
      try {
        // await addProductTypes(values);
        const newProductType = await addProductTypes(values);
        console.log(newProductType);

        setProductTypes((prev) => [...prev, newProductType.productType]);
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
            label="Name"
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

          {/* Side-by-side Unit and Price */}
          <Stack direction="row" spacing={2}>
            <TextField
              error={Boolean(formik.touched.unit && formik.errors.unit)}
              helperText={formik.touched.unit && formik.errors.unit}
              label="Unit"
              name="unit"
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
              select
              value={formik.values.unit}
              fullWidth
            >
              {units.map((unit, index) => (
                <MenuItem key={index} value={unit}>
                  {unit}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              type="number" // restricts input to numbers
              error={Boolean(formik.touched.price && formik.errors.price)}
              helperText={formik.touched.price && formik.errors.price}
              label="Price"
              name="price"
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
              value={formik.values.price}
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
            disabled={uploading || !formik.values.productImage}
          >
            {uploading ? "Processing..." : "Add Product Type"}
          </Button>
        </Box>
      </Box>
    </form>
  );
};

export default AddProductTypeForm;
