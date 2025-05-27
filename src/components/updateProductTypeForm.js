import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  Avatar,
  Box,
  Button,
  MenuItem,
  Stack,
  TextField,
  FormHelperText,
} from "@mui/material";
import { toast } from "react-toastify";

import { updateProductType } from "../utils/products-api";

const units = [
  "Bag", "Barrel", "Block", "Bottle", "Box", "Bunch", "Bushel", "Bundle", "Can", "Carton", "Centiliter", "Clove", "Conga",
  "Cup", "Dispenser", "Drop", "Drum", "Gallons", "Gram", "Head", "Jar", "Kilogram", "Liter", "Loaf", "Milligram",
  "Milliliter", "Mudu", "Ounce", "Pack", "Painter", "Peck", "Pint", "Pound", "Quart", "Sachet", "Slice", "Stalk",
  "Stick", "Tablespoon", "Teaspoon", "Tin", "Ton", "Tray", "Wrap"
];

const UpdateProductTypeForm = ({ onClose, productType, onUpdate }) => {
  const [preview, setPreview] = useState(productType?.image_url || "");
  const [uploading, setUploading] = useState(false);

  const formik = useFormik({
    initialValues: {
      type_id: productType.type_id,
      typeImage: null,
      name: productType.type_name || "",
      localName: productType.local_name || "",
      unit: productType.unit || "",
      price: productType.price || "",
      discount: productType.discount || "", // New field
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Name is required"),
      unit: Yup.string().required("Select a unit"),
      price: Yup.string().required("Price is required"),
      discount: Yup.number()
        .min(0, "Discount must be at least 0")
        .max(100, "Discount cannot exceed 100")
        .nullable()
        .transform((value, originalValue) => originalValue === "" ? null : value),
    }),
    onSubmit: async (values, { setSubmitting, setErrors }) => {
      setUploading(true);
      try {
        const updatedProduct = await updateProductType(productType.type_id, values);
        toast.success("Product type updated successfully!", { position: "top-center" });

        if (onUpdate) onUpdate(updatedProduct);
        onClose();
      } catch (error) {
        console.error("Error updating product type:", error);
        toast.error("Error updating product type", { position: "top-center" });
        setErrors({ submit: "Failed to update product type" });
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
    formik.setFieldValue("typeImage", file);
  };

  const isFormUnchanged = () => {
    return (
      formik.values.name === productType.type_name &&
      formik.values.localName === productType.local_name &&
      formik.values.unit === productType.unit &&
      formik.values.price === productType.price &&
      String(formik.values.discount || "") === String(productType.discount || "") &&
      !formik.values.typeImage
    );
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
              type="number"
              error={Boolean(formik.touched.price && formik.errors.price)}
              helperText={formik.touched.price && formik.errors.price}
              label="Price"
              name="price"
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
              value={formik.values.price}
              fullWidth
            />
            
            <TextField
              type="number"
              error={Boolean(formik.touched.discount && formik.errors.discount)}
              helperText={formik.touched.discount && formik.errors.discount}
              label="Discount (%)"
              name="discount"
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
              value={formik.values.discount}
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
            disabled={uploading || isFormUnchanged()}
          >
            {uploading ? "Updating..." : "Update Product Type"}
          </Button>
        </Box>
      </Box>
    </form>
  );
};

export default UpdateProductTypeForm;





























// import { useState, useEffect, useMemo } from "react";
// import { useFormik } from "formik";
// import * as Yup from "yup";
// import {
//   Avatar,
//   Box,
//   Button,
//   Stack,
//   TextField,
//   FormHelperText,
// } from "@mui/material";
// import { toast } from "react-toastify";

// import { getCategories, updateProductType } from "../utils/products-api";

// const UpdateProductTypeForm = ({ productType, onClose }) => {
//   const [preview, setPreview] = useState(productType?.image_url || "");
//   const [uploading, setUploading] = useState(false);
//   const [loading, setLoading] = useState(true);


//   const formik = useFormik({
//     enableReinitialize: true,
//     initialValues: {
//       productTypeName: productType?.type_name || "",
//       description: productType?.description || "",
//       productTypeImage: null,
//     },
//     validationSchema: Yup.object({
//       productTypeName: Yup.string().required("ProductType name is required"),
//       description: Yup.string().required("Description is required"),
//     }),
//     onSubmit: async (values, { setSubmitting, setErrors }) => {
//       setUploading(true);
//       try {
//         const updatedData = {
//           productTypeId: productType.type_id,
//           productTypeName: values.productTypeName,
//           description: values.description,
//           productTypeImage: values.productTypeImage,
//         };

//         console.log("updatedData: ", updatedData); return;

//         await updateProductType(updatedData);
//         toast.success("ProductType updated successfully!", {
//           position: "top-center",
//           autoClose: 5000,
//         });

//         onClose();
//       } catch (error) {
//         console.error("Error updating productType:", error);
//         toast.error("Error updating productType", {
//           position: "top-center",
//           autoClose: 5000,
//         });
//         setErrors({ submit: "Failed to update productType." });
//       } finally {
//         setUploading(false);
//         setSubmitting(false);
//       }
//     },
//   });

//   const hasChanged = useMemo(() => {
//     return (
//       formik.values.productTypeName !== productType.name ||
//       formik.values.description !== productType.description ||
//       !!formik.values.productTypeImage
//     );
//   }, [formik.values, productType]);

//   const handleImageUpload = (event) => {
//     const file = event.target.files[0];
//     if (!file) return;

//     setPreview(URL.createObjectURL(file));
//     formik.setFieldValue("productTypeImage", file);
//   };

//   return (
//     <form onSubmit={formik.handleSubmit}>
//       <Stack alignItems="center" direction="row" spacing={2} sx={{ mb: 3 }}>
//         <Avatar
//           src={preview || "/assets/avatars/landscape-placeholder.svg"}
//           sx={{ height: 64, width: 64, borderRadius: "10px" }}
//         />
//         <div>
//           <Button component="label" color="primary" variant="outlined" disabled={uploading}>
//             {uploading ? "Uploading..." : "Change Image"}
//             <input type="file" accept="image/*" hidden onChange={handleImageUpload} />
//           </Button>
//         </div>
//       </Stack>

//       <Box>
//         <Stack spacing={2}>
//           <TextField
//             error={Boolean(formik.touched.productTypeName && formik.errors.productTypeName)}
//             fullWidth
//             helperText={formik.touched.productTypeName && formik.errors.productTypeName}
//             label="ProductType Name"
//             name="productTypeName"
//             onBlur={formik.handleBlur}
//             onChange={formik.handleChange}
//             value={formik.values.productTypeName}
//           />

//           <TextField
//             error={Boolean(formik.touched.description && formik.errors.description)}
//             fullWidth
//             helperText={formik.touched.description && formik.errors.description}
//             label="Description"
//             name="description"
//             onBlur={formik.handleBlur}
//             onChange={formik.handleChange}
//             multiline
//             rows={3}
//             value={formik.values.description}
//           />
//         </Stack>

//         {formik.errors.submit && (
//           <FormHelperText error sx={{ mt: 3 }}>
//             {formik.errors.submit}
//           </FormHelperText>
//         )}

//         <Box sx={{ mt: 3 }}>
//           <Button
//             color="primary"
//             size="large"
//             type="submit"
//             variant="contained"
//             disabled={uploading || !hasChanged}
//           >
//             {uploading ? "Updating..." : "Update ProductType"}
//           </Button>
//         </Box>
//       </Box>
//     </form>
//   );
// };

// export default UpdateProductTypeForm;
