import { Dialog, DialogActions, DialogContent, DialogTitle, Button, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

const Modal = ({ title = "Modal title", open, onClose, children }) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      sx={{
        '& .MuiDialog-paper': {
          borderRadius: '12px',
          padding: '5px',
          minWidth: '30%',
        },
      }}
    >
      <DialogTitle>
        {title}
        <IconButton
          edge="end"
          color="error"
          onClick={onClose}
          sx={{
            position: 'absolute',
            top: 8,
            right: 20,
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        {children}
      </DialogContent>
      {/* <DialogActions>
        <Button onClick={onClose} color="error" variant="outlined">
          Cancel
        </Button>
      </DialogActions> */}
    </Dialog>
  );
};

export default Modal;
