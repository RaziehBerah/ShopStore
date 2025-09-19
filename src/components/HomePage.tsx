import {
  Box,
  Button,
  Heading,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
} from "@chakra-ui/react";
import { FaChevronDown } from "react-icons/fa";
import useLanguage from "../hooks/useLanguage";

const HomePage = () => {
  const { getLabel } = useLanguage();
  return (
    <Box padding={4}>
      <Heading>{getLabel("welcomeMessage")}</Heading>
      <Text paddingY={4} whiteSpace="pre-line">
        {getLabel("aboutProject")}
      </Text>
    </Box>
  );
};

export default HomePage;
