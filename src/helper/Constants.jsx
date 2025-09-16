export const HEADER_TABS = [
  {
    header: 'Home',
    redirectTo: '/',
    isSubHeader: false,
  },
  {
    header: 'About',
    redirectTo: '/about',
    isSubHeader: false,
  },
  {
    header: 'Collection',
    redirectTo: '/collection',
    isSubHeader: false,
  },
  {
    header: 'Export',
    redirectTo: '/export',
    isSubHeader: false,
  },
  {
    header: 'Utilities',
    redirectTo: '/utilities',
    isSubHeader: true,
  },
  {
    header: 'Blog',
    redirectTo: '/blog',
    isSubHeader: false,
  },
  {
    header: 'Contact',
    redirectTo: '/contact',
    isSubHeader: false,
  },
];

export const FOOTER_DATA_LIST = [
  {
    title: 'Quick Links',
    dataList: [
      {
        label: 'About Us',
        path: '/about',
      },
      {
        label: 'Export',
        path: '/export',
      },
      {
        label: 'Contact Us',
        path: '/contact',
      },
    ],
  },
  {
    title: 'Utilities',
    dataList: [
      {
        label: 'Tile Calculator',
        path: '/utilities/tile-calculator',
      },
      {
        label: 'Technical Specification',
        path: '/utilities/technical-specification',
      },
      {
        label: 'Packing Details',
        path: '/utilities/packing-details',
      },
    ],
  },
  {
    title: 'GVT/PGVT Tiles',
    dataList: ['300x600MM', '600x600MM', '600x1200MM'],
  },
  {
    title: 'Large Tiles',
    dataList: ['800x1600MM', '1200x1800MM', '1200x2400MM'],
  },
];

export const HEADER_CONTACT_DETAILS = [
  {
    title: 'Corporate Office',
    data: 'Jetpar Pipli Road, Shapar Morbi Gujrat 363642, India',
  },
  {
    title: 'Call Us',
    data: {
      Telephone: '+91 99090 38000',
    },
  },
  {
    title: 'Mail Us',
    data: {
      Email: 'export@essenglobal.in',
    },
  },
];

export const HEADER_TAB_SUB_LIST = [
  {
    label: 'Tile Calculator',
    to: '/utilities/tile-calculator',
  },
  {
    label: 'Technical Specification',
    to: '/utilities/technical-specification',
  },
  {
    label: 'Packing Details',
    to: '/utilities/packing-details',
  },
];
