import { RouteObject } from "react-router-dom";
import App from "./App";
import HomePage from "./components/HomePage";

const Routes: RouteObject[] = [
  {
    path: "/",
    element: <App />,
    children: [{ index: true, element: <HomePage /> }],
  },
];

export default Routes;
