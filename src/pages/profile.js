import { useState, useEffect, useContext } from "react";
import { Helmet } from 'react-helmet-async';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  Avatar,
  Box,
  Button,
  Card,
  Container,
  FormHelperText,
  Stack,
  TextField,
  Typography,
  Unstable_Grid2 as Grid,
  CircularProgress
} from '@mui/material';

import { toast } from "react-toastify";
import { updateProfile, getAdminDetails } from 'src/apis';
import { AuthContext } from '../context/AuthContext';


const Page = () => {
  const { token } = useContext(AuthContext);
  const adminSessionDetails = JSON.parse(sessionStorage.getItem("admin")) || {};

  const [preview, setPreview] = useState("");
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [admin, setAdmin] = useState(null); // Admin details initially null
  const [formInitialized, setFormInitialized] = useState(false);


  // Fetch admin details
  useEffect(() => {
    const fetchAdminDetails = async () => {
      try {
        const data = await getAdminDetails(adminSessionDetails?.id);
        setAdmin(data.admin);
      } catch (error) {
        console.error('Error fetching admin details:', error);
        toast.error("Failed to load admin details");
      } finally {
        setLoading(false);
      }
    };

    fetchAdminDetails();
  }, [adminSessionDetails?.id, token]);

  // Delay formik setup by 2 seconds

  useEffect(() => {
    if (admin) {
      formik.setValues({
        firstName: admin.first_name || '',
        lastName: admin.last_name || '',
        email: admin.email || '',
        role: admin.role || '',
        profileImage: admin.image_url || null,
        adminId: admin.id || '',
      });
      setFormInitialized(true);
    }
  }, [admin]);

  // Only initialize formik once formInitialized is true
  const formik = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
      email: '',
      role: '',
      profileImage: null,
      adminId: '',
    },
    validationSchema: Yup.object({
      firstName: Yup.string().max(255).required('First name is required'),
      lastName: Yup.string().max(255).required('Last name is required'),
    }),
    onSubmit: async (values, { setSubmitting, setErrors }) => {
      setUploading(true);
  
      const { email, role, ...filteredValues } = values;
  
      try {
        await updateProfile(filteredValues);
        toast.success("Profile updated successfully!", {
          position: "top-center",
          autoClose: 10000,
        });
      } catch (error) {
        console.error("Error updating profile:", error);
        toast.error("Error updating profile", {
          position: "top-center",
          autoClose: 10000,
        });
        setErrors({ submit: "Failed to update profile." });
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
    formik.setFieldValue("profileImage", file);
  };



  if (loading || !formInitialized || !formik) {
    return (
      <Box
        sx={{
          flexGrow: 1,
          py: 8,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <CircularProgress />
      </Box>
    );
  }


  return (
    <>
      <Helmet>
        <title>Profile</title>
      </Helmet>
      <Box sx={{ flexGrow: 1, py: 8 }}>
        <Container maxWidth="xl">
          <Stack spacing={3}>
            <div>
              <Typography variant="h4">Profile</Typography>
            </div>
            <div>
              <Grid container spacing={3}>
                <Grid xs={12} md={4}>
                  <Typography variant="h6">Account</Typography>
                </Grid>
                <Grid xs={12} md={8}>
                  <Card sx={{ p: 3 }}>
                    <form onSubmit={formik.handleSubmit}>
                      <Stack alignItems="center" direction="row" spacing={2} sx={{ mb: 3 }}>
                        <Avatar
                          src={preview || formik.values.profileImage || "/assets/avatars/landscape-placeholder.svg"}
                          sx={{ height: 64, width: 64, borderRadius: '10px' }}
                        />
                        <Stack alignItems="flex-start" direction="column" spacing={1}>
                          <Button
                            component="label"
                            color="primary"
                            variant="outlined"
                            disabled={uploading}
                          >
                            {uploading ? "Uploading..." : "Upload Image"}
                            <input type="file" accept="image/*" hidden onChange={handleImageUpload} />
                          </Button>
                          <Typography color="text.secondary" variant="caption">
                            Recommended dimensions: 200x200, maximum file size: 5MB
                          </Typography>
                        </Stack>
                      </Stack>
                      <Box sx={{ maxWidth: 420 }}>
                        <Stack spacing={3}>
                          <TextField
                            error={Boolean(formik.touched.firstName && formik.errors.firstName)}
                            fullWidth
                            helperText={formik.touched.firstName && formik.errors.firstName}
                            label="First Name"
                            name="firstName"
                            onBlur={formik.handleBlur}
                            onChange={formik.handleChange}
                            value={formik.values.firstName}
                          />
                          <TextField
                            error={Boolean(formik.touched.lastName && formik.errors.lastName)}
                            fullWidth
                            helperText={formik.touched.lastName && formik.errors.lastName}
                            label="Last Name"
                            name="lastName"
                            onBlur={formik.handleBlur}
                            onChange={formik.handleChange}
                            value={formik.values.lastName}
                          />
                          <TextField
                            error={Boolean(formik.touched.email && formik.errors.email)}
                            fullWidth
                            helperText={formik.touched.email && formik.errors.email}
                            label="Email address"
                            name="email"
                            onBlur={formik.handleBlur}
                            onChange={formik.handleChange}
                            type="email"
                            value={formik.values.email}
                            disabled
                          />
                          <TextField
                            error={Boolean(formik.touched.role && formik.errors.role)}
                            fullWidth
                            helperText={formik.touched.role && formik.errors.role}
                            label="Role"
                            name="role"
                            onBlur={formik.handleBlur}
                            onChange={formik.handleChange}
                            value={formik.values.role}
                            disabled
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
                            disabled={formik.isSubmitting}
                            fullWidth
                          >
                            {formik.isSubmitting ? <CircularProgress size={24} color="inherit" /> : "Save details"}
                          </Button>
                        </Box>
                      </Box>
                    </form>
                  </Card>
                </Grid>
              </Grid>
            </div>
          </Stack>
        </Container>
      </Box>
    </>
  );
};

export default Page;
