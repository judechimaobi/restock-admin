import React, { useState, useEffect, useContext } from 'react';
import {
  Stack,
  TextField,
  Paper,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  CircularProgress,
  Box,
} from '@mui/material';
import { searchProductTypes } from 'src/apis';

import { AuthContext } from '../context/AuthContext';


const ProductTypeSelector = ({ formik }) => {
  const { token } = useContext(AuthContext);
  const [searchQuery, setSearchQuery] = useState('');
  const [options, setOptions] = useState([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (searchQuery.trim()) {
        setLoading(true);
        try {
          const response = await searchProductTypes(searchQuery);
          setOptions(response);
        } catch (err) {
          console.error(err.message);
          setOptions([]);
        } finally {
          setLoading(false);
          setOpen(true);
        }
      } else {
        setOptions([]);
        setOpen(false);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery, token]);

  const handleSelect = (item) => {
    formik.setFieldValue('name', item.name);
    formik.setFieldValue('type_id', item.type_id);
    setOpen(false);
  };

  return (
    <Stack direction="column" spacing={1} sx={{ position: 'relative' }}>
      <TextField
        label="Type ID"
        name="type_id"
        value={formik.values.type_id}
        error={Boolean(formik.touched.type_id && formik.errors.type_id)}
        helperText={formik.touched.type_id && formik.errors.type_id}
        fullWidth
        sx={{ display: 'none' }}
      />

      <TextField
        label="Item Name (Start typing to select)"
        name="name"
        onBlur={formik.handleBlur}
        onChange={(e) => {
          setSearchQuery(e.target.value);
          formik.setFieldValue('name', e.target.value);
          // formik.setFieldValue('type_id', e.target.value);
        }}
        value={formik.values.name}
        error={Boolean(formik.touched.name && formik.errors.name)}
        helperText={formik.touched.name && formik.errors.name}
        fullWidth
        autoComplete="off"
      />

      {(open || loading) && (
        <Paper
          sx={{
            position: 'absolute',
            zIndex: 10,
            top: '100%',
            left: 0,
            right: 0,
            maxHeight: 200,
            overflowY: 'auto',
            p: 1,
          }}
        >
          {loading ? (
            <Box display="flex" justifyContent="center" py={2}>
              <CircularProgress size={24} />
            </Box>
          ) : options.length > 0 ? (
            <List>
              {options.map((item) => (
                <ListItem key={item.type_id} disablePadding>
                  <ListItemButton onClick={() => handleSelect(item)}>
                    <ListItemText primary={item.name} />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          ) : (
            <Box textAlign="center" py={2} color="text.secondary">
              No matches found
            </Box>
          )}
        </Paper>
      )}
    </Stack>
  );
};

export default ProductTypeSelector;
