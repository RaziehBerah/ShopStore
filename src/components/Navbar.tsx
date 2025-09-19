import { HStack, Text } from "@chakra-ui/react";
import { BiSolidHomeAlt2 } from "react-icons/bi";
import { FiShoppingCart } from "react-icons/fi";
import useLanguage from "../hooks/useLanguage";
import AuthState from "./AuthState";
import LanguageSelector from "./LanguageSelector";

const Navbar = () => {
  const { getLabel } = useLanguage();

  return (
    <HStack
      justifyContent={"space-between"}
      padding={4}
      borderBottom="1px solid"
      borderColor="gray.200"
      bgColor={"gray.100"}
    >
      <HStack spacing={5}>
        <BiSolidHomeAlt2 size={20} />

        <Text>{getLabel("products")}</Text>

        <Text>{getLabel("admin")}</Text>
      </HStack>
      <HStack>
        <Text fontWeight="bold" fontSize="sm" align="center" lineHeight="24px">
          <FiShoppingCart size={24} />
        </Text>

        <LanguageSelector />
        <AuthState />
      </HStack>
    </HStack>
  );
};

export default Navbar;
