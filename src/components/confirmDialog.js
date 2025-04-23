import React, { useState } from 'react';
import { Modal, Button, Typography, Box, CircularProgress } from '@mui/material';

const ConfirmDialog = ({ open, title, description, onClose, onConfirm }) => {
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    setLoading(true);
    try {
      await onConfirm(); // Await in case onConfirm is async
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open={open} onClose={!loading ? onClose : undefined}>
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          bgcolor: 'background.paper',
          boxShadow: 24,
          p: 4,
          borderRadius: 2,
          minWidth: 300,
        }}
      >
        <Typography variant="h6" mb={2}>{title}</Typography>
        <Typography variant="body1" mb={3}>{description}</Typography>
        <Box display="flex" justifyContent="flex-end" gap={2}>
          <Button onClick={onClose} variant="outlined" color="error" disabled={loading}>
            No
          </Button>
          <Button
            onClick={handleConfirm}
            variant="contained"
            color="primary"
            disabled={loading}
            startIcon={loading && <CircularProgress size={20} color="inherit" />}
          >
            {loading ? 'Processing...' : 'Yes'}
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};

export default ConfirmDialog;
