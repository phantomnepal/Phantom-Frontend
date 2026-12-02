const sidebarItems = [
  {
    label: "Products",
    href: "/admin/product",
    children: [
      {
        label: "Add Product",
        href: "/admin/product/add",
      },
      {
        label: "List Products",
        href: "/admin/product/list",
      },
    ],
  },
  {
    label: "Admin Users",
    href: "/admin/admin-users",
    children: [
      {
        label: "Add User",
        href: "/admin/admin-users/add",
      },
      {
        label: "List Users",
        href: "/admin/admin-users/list",
      },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Add Service",
        href: "/services/add",
      },
      {
        label: "List Services",
        href: "/services/list",
      },
    ],
  },
  {
    label: "Brands",
    href: "/brands",
    children: [
      {
        label: "Add Brand",
        href: "/brands/add",
      },
      {
        label: "List Brands",
        href: "/brands/list",
      },
    ],
  },
  {
    label: "Gallery",
    href: "/gallery",
  },
  {
    label: "About Us",
    href: "/about-us",
  },
  {
    label: "Contact",
    href: "/contact",
  },
  {
    label: "Offers",
    href: "/offers",
  },
];

export default sidebarItems;