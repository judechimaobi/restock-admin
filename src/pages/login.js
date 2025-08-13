import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Paper,
  Alert,
  Stack,
  CircularProgress,
  InputAdornment,
  IconButton
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
// import { adminLogin } from "src/apis";
import { AuthContext } from '../context/AuthContext';


export const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [error, setError] = useState(""); // Error state
  const [loading, setLoading] = useState(false); // Loading state
  const [showPassword, setShowPassword] = useState(false); // Password visibility state

  const handleChange = (event) => {
    setCredentials({
      ...credentials,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(credentials);
      // setTimeout(() => {
      //   navigate("/");
      // }, 500);
    } catch (error) {
      setError(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <Container
      maxWidth="xs"
      sx={{
        display: "flex",
        alignItems: "center",
        flexDirection: 'column',
        justifyContent: "center",
        height: "100vh",
      }}
    >
      <Box sx={{ mt: 'auto', mb: 5 }}>
        <img
          src="/logo-icon-text.png"
          alt="Logo"
          style={{ width: "220px", height: "auto" }}
        />
      </Box>
      <Paper elevation={3} sx={{ padding: 3, width: "100%", textAlign: "center", mb: "auto" }}>
        <Typography variant="h5" gutterBottom>
          Login
        </Typography>

        {/* Error display */}
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} autoComplete="off">
          <Stack spacing={2}>
            <TextField
              label="Email"
              name="email"
              type="email"
              fullWidth
              margin="normal"
              required
              value={credentials.email}
              onChange={handleChange}
              autoComplete="new-email"
              placeholder="Enter your email"
              InputLabelProps={{
                shrink: true,
                sx: { textAlign: 'left' },
              }}
            />

            <TextField
              label="Password"
              name="password"
              type={showPassword ? "text" : "password"}
              fullWidth
              margin="normal"
              required
              value={credentials.password}
              onChange={handleChange}
              autoComplete="new-password"
              placeholder="Enter your password"
              InputLabelProps={{
                shrink: true,
                sx: { textAlign: 'left' },
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={togglePasswordVisibility} edge="end">
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            {/* Show the loader if loading is true */}
            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{ mt: 2 }}
              disabled={loading}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : "Login"}
            </Button>
          </Stack>
        </Box>
      </Paper>
      {/* Copyright Text */}
      <Typography variant="body2" color="text.secondary" sx={{ mb: 5 }}>
        &copy; {new Date().getFullYear()} Restock Africa. All Rights Reserved.
      </Typography>
    </Container>
  );
};

export default Login;
