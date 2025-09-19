import { RouteObject } from "react-router-dom";
import App from "./App";
import AdminLayOut from "./components/AdminLayout";
import HomePage from "./components/HomePage";
import ProductsList from "./components/ProductList";
import AdminEditProductPage from "./pages/AdminEditProductPage";
import AdminHomePage from "./pages/AdminHomePage";
import AdminNewProductPage from "./pages/AdminNewProductPage";
import AdminProductsListPage from "./pages/AdminProductsListPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";

const Routes: RouteObject[] = [
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "products", element: <ProductsList /> },
      { path: "products/:id", element: <ProductDetailsPage /> },
      {
        path: "admin",
        element: <AdminLayOut />,
        children: [
          { index: true, element: <AdminHomePage /> },
          { path: "products", element: <AdminProductsListPage /> },
          { path: "products/:id", element: <AdminEditProductPage /> },
          { path: "newProduct", element: <AdminNewProductPage /> },
        ],
      },
    ],
  },
];

export default Routes;
