import ChartPieIcon from "@heroicons/react/24/solid/ChartPieIcon"
import CogIcon from "@heroicons/react/24/solid/CogIcon"
import DocumentTextIcon from "@heroicons/react/24/solid/DocumentTextIcon"
import ShoppingCartIcon from "@heroicons/react/24/solid/ShoppingCartIcon"
import { CategoryOutlined, DashboardOutlined, People, Person2, ShoppingBagOutlined, ShoppingCartOutlined, AddBox, GifBox, CardGiftcard } from "@mui/icons-material";
import { SvgIcon } from '@mui/material';

export const items = [
  {
    href: '/',
    icon: (
      <SvgIcon>
        <DashboardOutlined />
      </SvgIcon>
    ),
    label: 'Home'
  },
  {
    href: '/orders',
    icon: (
      <SvgIcon>
        <ShoppingBagOutlined />
      </SvgIcon>
    ),
    label: 'Orders'
  },
  {
    href: '/products',
    icon: (
      <SvgIcon>
        <CategoryOutlined />
      </SvgIcon>
    ),
    label: 'Products'
  },
  {
    href: '/bundles',
    icon: (
      <SvgIcon>
        <CardGiftcard />
      </SvgIcon>
    ),
    label: 'Bundles'
  },
  {
    href: '/users',
    icon: (
      <SvgIcon>
        <People />
      </SvgIcon>
    ),
    label: 'Users'
  },
  {
    href: '/profile',
    icon: (
      <SvgIcon>
        <Person2 />
      </SvgIcon>
    ),
    label: 'Profile'
  },
  // {
  //   href: '/theme',
  //   icon: (
  //     <SvgIcon>
  //       <DocumentTextIcon />
  //     </SvgIcon>
  //   ),
  //   label: 'Theme'
  // },
  // {
  //   href: '/icons',
  //   icon: (
  //     <SvgIcon>
  //       <StarIcon />
  //     </SvgIcon>
  //   ),
  //   label: 'Icons'
  // },
  // {
  //   href: '/404',
  //   icon: (
  //     <SvgIcon>
  //       <ExclamationTriangleIcon />
  //     </SvgIcon>
  //   ),
  //   label: 'Error'
  // }
];
