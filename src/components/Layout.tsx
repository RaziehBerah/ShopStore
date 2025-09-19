import { Box } from "@chakra-ui/react";
import { Outlet } from "react-router-dom";
import useLanguage from "../hooks/useLanguage";
import Navbar from "./Navbar";

const LayOut = () => {
  const { currentLanguage } = useLanguage();
  return (
    <Box dir={currentLanguage === "en" ? "ltr" : "rtl"}>
      <Navbar />
      <Outlet />
    </Box>
  );
};

export default LayOut;
