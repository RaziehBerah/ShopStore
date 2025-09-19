import { HStack, Text } from "@chakra-ui/react";
import { BiSolidHomeAlt2 } from "react-icons/bi";
import { FiShoppingCart } from "react-icons/fi";
import { Link } from "react-router-dom";
import useLanguage from "../hooks/useLanguage";
import useCartStore from "../store";
import AuthState from "./AuthState";
import LanguageSelector from "./LanguageSelector";

const Navbar = () => {
  const { getLabel } = useLanguage();
  const cartItems = useCartStore((s) => s.cartItems);

  const itemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <HStack
      justifyContent={"space-between"}
      padding={4}
      borderBottom="1px solid"
      borderColor="gray.200"
      bgColor={"gray.100"}
    >
      <HStack spacing={5}>
        <Link to={"/"}>
          <BiSolidHomeAlt2 size={20} />
        </Link>
        <Link to={"/products"}>
          <Text>{getLabel("products")}</Text>
        </Link>

        <Link to={"/admin"}>
          <Text>{getLabel("admin")}</Text>
        </Link>
      </HStack>
      <HStack>
        <Text fontWeight="bold" fontSize="sm" align="center" lineHeight="24px">
          {itemCount}
          <FiShoppingCart size={24} />
        </Text>

        <LanguageSelector />
        <AuthState />
      </HStack>
    </HStack>
  );
};

export default Navbar;
