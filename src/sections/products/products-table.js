import PropTypes from 'prop-types';
import { format } from 'date-fns';
import numeral from 'numeral';
import EllipsisVerticalIcon from '@heroicons/react/24/solid/EllipsisVerticalIcon';
import {
  Box,
  Button,
  Divider,
  IconButton,
  Link,
  Stack,
  SvgIcon,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  TableRow,
  Typography
} from '@mui/material';
import { Scrollbar } from 'src/components/scrollbar';
import { useNavigate } from "react-router-dom";
import { RemoveRedEye, RemoveRedEyeOutlined, SmartButtonOutlined } from '@mui/icons-material';

const statusMap = {
  complete: {
    color: 'success.main',
    label: 'Complete'
  },
  created: {
    color: 'neutral.500',
    label: 'Created'
  },
  delivered: {
    color: 'warning.main',
    label: 'Delivered'
  },
  placed: {
    color: 'info.main',
    label: 'Placed'
  },
  processed: {
    color: 'error.main',
    label: 'Processed'
  }
};

export const ProductsTable = (props) => {
  const {
    count = 0,
    items = [],
    onPageChange = () => {},
    page = 0,
    rowsPerPage = 0,
    onRowsPerPageChange
  } = props;

  const navigate = useNavigate();

  return (
    <div>
      <Scrollbar>
        <Table sx={{ minWidth: 800 }}>
          <TableHead>
            <TableRow>
              <TableCell>
                Id
              </TableCell>
              <TableCell>
                Image
              </TableCell>
              <TableCell>
                Name
              </TableCell>
              <TableCell>
                Description
              </TableCell>
              <TableCell>
                Category
              </TableCell>
              <TableCell />
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((product) => {
              // console.log(product);

              return (
                <TableRow key={product.product_id}>
                  <TableCell>
                    <Link
                      color="inherit"
                      href="#"
                      underline="none"
                      variant="subtitle2"
                    >
                      #{product.product_id}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <img src={product.image_url} width={40} height={40} style={{borderRadius: 5}} />
                  </TableCell>
                  <TableCell 
                    color="inherit"
                    underline="none"
                    variant="subtitle2"
                    onClick={() => navigate("/product-types", { state: { product } })}
                    sx={{cursor: "pointer"}}
                  >
                    
                      <Typography
                        color="inherit"
                        underline="none"
                        variant="subtitle2"
                        onClick={() => navigate("/product-types", { state: { product } })}
                      >
                        {product.name}
                      </Typography>
                      <Typography
                        color="text.secondary"
                        variant="inherit"
                        sx={{fontSize: 10}}
                      >
                        {product.local_name}
                      </Typography>
                  </TableCell>
                  <TableCell>
                    {product.description}
                  </TableCell>
                  <TableCell>
                    <Stack
                      alignItems="center"
                      direction="row"
                      spacing={1}
                    >
                      <Typography variant="body2">
                        {product.category_id}
                      </Typography>
                    </Stack>
                  </TableCell>
                  <TableCell align="right">
                  <Button
                    size="small"
                    variant="outlined"
                    onClick={() => navigate("/product-types", { state: { product } })}
                    sx={{
                      color: "gray",
                      borderColor: "gray",
                      display: "flex",
                      alignItems: "center",
                      gap: 1, // Adds spacing between icon and text
                      padding: "4px 12px",
                      "&:hover": {
                        borderColor: "darkgray",
                        backgroundColor: "rgba(0, 0, 0, 0.04)",
                      },
                    }}
                  >
                    <RemoveRedEyeOutlined />
                    <Typography variant="body2" fontSize={12}>
                      View types
                    </Typography>
                  </Button>
                  </TableCell>
                  <TableCell align="right">
                    <IconButton>
                      <SvgIcon fontSize="small">
                        <EllipsisVerticalIcon />
                      </SvgIcon>
                    </IconButton>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Scrollbar>
      <Divider />
      <TablePagination
        rowsPerPageOptions={[5, 10, 25, 50]}
        component="div"
        count={count}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={onPageChange}
        onRowsPerPageChange={onRowsPerPageChange}
      />
    </div>
  );
};

ProductsTable.propTypes = {
  items: PropTypes.array,
  page: PropTypes.number,
  rowsPerPage: PropTypes.number,
  onPageChange: PropTypes.func,
  onRowsPerPageChange: PropTypes.func
};
