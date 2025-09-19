import { RouteObject } from "react-router-dom";
import App from "./App";
import HomePage from "./components/HomePage";
import ProductsList from "./components/ProductList";
import ProductDetailsPage from "./components/ProductDetailsPage";

const Routes: RouteObject[] = [
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
       { path: "products", element: <ProductsList /> },
      { path: "products/:id", element: <ProductDetailsPage /> },
    ],
  },
];

export default Routes;
