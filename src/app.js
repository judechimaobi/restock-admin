import { useRoutes } from 'react-router-dom';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { routes } from './routes';
import { createTheme } from './theme';
import 'simplebar-react/dist/simplebar.min.css';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const App = () => {
  const element = useRoutes(routes);
  const theme = createTheme({
    colorPreset: 'green',
    contrast: 'high'
  });

  return (
    <ThemeProvider theme={theme}>
      <ToastContainer />
      <CssBaseline />
      {element}
    </ThemeProvider>
  );
};
