import PropTypes from 'prop-types';
import { format } from 'date-fns';
import numeral from 'numeral';
import EllipsisVerticalIcon from '@heroicons/react/24/solid/EllipsisVerticalIcon';
import {
  Box,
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

const statusMap = {
  pending: {
    color: 'warning.main',
    label: 'Pending'
  },
  processed: {
    color: 'info.main',
    label: 'Processing'
  },
  shipped: {
    color: 'info.main',
    label: 'shipped'
  },
  delivered: {
    color: 'success.main',
    label: 'Delivered'
  },
  cancelled: {
    color: 'error.main',
    label: 'Cancelled'
  },
  refunded: {
    color: 'neutral.500',
    label: 'Refunded'
  },

};

const formatCurrency = (value) => {
  const numericValue = parseFloat(value);
  if (isNaN(numericValue)) {
    return 'Invalid value';
  }
  return '\u20A6' + numericValue.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
};

const formatDateTime = (datetimeString) => {
  const date = new Date(datetimeString);
  const datePart = date.toLocaleDateString(); // e.g., "3/17/2025"
  const timePart = date.toLocaleTimeString(); // e.g., "11:41:04 PM"
  return {
    date: datePart,
    time: timePart
  };
};

export const OrdersTable = (props) => {
  const {
    count = 0,
    items = [],
    onPageChange = () => {},
    page = 0,
    rowsPerPage = 0,
    onRowsPerPageChange
  } = props;

  // console.log(items); return;

  return (
    <div>
      <Scrollbar>
        <Table sx={{ minWidth: 800 }}>
          <TableHead>
            <TableRow>
              <TableCell>
                Order ID
              </TableCell>
              <TableCell>
                Date (placed on)
              </TableCell>
              <TableCell>
                Customer details
              </TableCell>
              <TableCell>
                Status
              </TableCell>
              <TableCell>
                Sub-total
              </TableCell>
              <TableCell>
                VAT
              </TableCell>
              <TableCell>
                Total
              </TableCell>
              <TableCell>
                Grand total (Amount paid)
              </TableCell>
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((order) => {
              const status = statusMap[order.status];
              const { date, time } = formatDateTime(order.created_at);
              const createdDate = date;
              const createdTime = time;
              const subTotal = order.subtotal; // Currency format
              const vat = order.vat; // Currency format
              const totalAmount = order.total; // Currency format
              const grandTotal = order.grand_total; // Currency format

              return (
                <TableRow key={order.order_id}>
                  <TableCell>
                    <Link
                      color="inherit"
                      href="#"
                      underline="none"
                      variant="subtitle2"
                    >
                      #{order.order_id}
                    </Link>
                  </TableCell>
                  <TableCell>
                    <Typography
                      color="inherit"
                      variant="inherit"
                    >
                      {createdDate}
                    </Typography>
                    <Typography
                      color="text.secondary"
                      variant="inherit"
                    >
                      {createdTime}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography color="text.secondary" variant="inherit">
                      {order.first_name} {order.last_name}
                    </Typography>
                    <Typography color="text.secondary" variant="inherit">
                      {order.email}
                    </Typography>
                    <Typography color="text.secondary" variant="inherit">
                      {order.dob} {order.gender}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Stack
                      alignItems="center"
                      direction="row"
                      spacing={1}
                    >
                      <Box
                        sx={{
                          backgroundColor: status.color,
                          borderRadius: '50%',
                          height: 8,
                          width: 8
                        }}
                      />
                      <Typography variant="body2">
                        {status.label}
                      </Typography>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    {formatCurrency(subTotal)}
                  </TableCell>
                  <TableCell>
                    {formatCurrency(vat)}
                  </TableCell>
                  <TableCell>
                    {formatCurrency(totalAmount)}
                  </TableCell>
                  <TableCell sx={{fontWeight: 'bold'}}>
                    {formatCurrency(grandTotal)}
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
        rowsPerPageOptions={[5, 10, 25]}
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

OrdersTable.propTypes = {
  items: PropTypes.array,
  page: PropTypes.number,
  rowsPerPage: PropTypes.number,
  onPageChange: PropTypes.func,
  onRowsPerPageChange: PropTypes.func
};
