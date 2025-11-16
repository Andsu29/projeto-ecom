const routes = [
  {
    path: "/login",
    component: () => import("layouts/MainLayout.vue"),
    children: [{ path: "", component: () => import("pages/LoginPage.vue") }],
  },
  {
    path: "/cadastro",
    component: () => import("layouts/MainLayout.vue"),
    children: [{ path: "", component: () => import("pages/RegisterUser.vue") }],
  },
  {
    path: "/",
    component: () => import("layouts/MainLayout.vue"),
    children: [{ path: "", component: () => import("pages/IndexPage.vue") }],
  },
  {
    path: "/feminino",
    component: () => import("layouts/MainLayout.vue"),
    children: [
      {
        path: "",
        name: "Feminino",
        component: () => import("pages/ProductsPage.vue"),
      },
    ],
  },
  {
    path: "/masculino",
    component: () => import("layouts/MainLayout.vue"),
    children: [
      {
        path: "",
        name: "Masculino",
        component: () => import("pages/ProductsPage.vue"),
      },
    ],
  },
  {
    path: "/infantil",
    component: () => import("layouts/MainLayout.vue"),
    children: [
      {
        path: "",
        name: "Infantil",
        component: () => import("pages/ProductsPage.vue"),
      },
    ],
  },
  {
    path: "/calcados",
    component: () => import("layouts/MainLayout.vue"),
    children: [
      {
        path: "",
        name: "Calcados",
        component: () => import("pages/ProductsPage.vue"),
      },
    ],
  },
  {
    path: "/cameba",
    component: () => import("layouts/MainLayout.vue"),
    children: [
      {
        path: "",
        name: "Cameba",
        component: () => import("pages/ProductsPage.vue"),
      },
    ],
  },
  {
    path: "/acessorios",
    component: () => import("layouts/MainLayout.vue"),
    children: [
      {
        path: "",
        name: "Acessorios",
        component: () => import("pages/ProductsPage.vue"),
      },
    ],
  },
  {
    path: "/produto/:id",
    name: "produtos",
    component: () => import("layouts/MainLayout.vue"),
    children: [
      {
        path: "",
        name: "produto",
        component: () => import("pages/DetailProduct.vue"),
      },
    ],
  },
  {
    path: "/checkout",
    component: () => import("layouts/MainLayout.vue"),
    children: [{ path: "", component: () => import("pages/CheckOut.vue") }],
  },
  {
    path: "/:catchAll(.*)*",
    component: () => import("pages/ErrorNotFound.vue"),
  },
];

export default routes;
