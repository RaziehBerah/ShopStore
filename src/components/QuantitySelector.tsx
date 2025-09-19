import { Button, HStack, Text } from "@chakra-ui/react";
import { Product } from "../entities";
import useLanguage from "../hooks/useLanguage";
import useCartStore from "../store";
interface Props {
  product: Product;
}
const QuantitySelector = ({ product }: Props) => {
  const { getLabel } = useLanguage();
  const cartItems = useCartStore((s) => s.cartItems);
  const addToCart = useCartStore((s) => s.addToCart);
  const removeFromCart = useCartStore((s) => s.removeFromCart);

  const cartItem = cartItems.find((item) => item.product.id === product.id);
  if (!cartItem)
    return (
      <Button
        bg="blue.600"
        width="140px"
        height="32px"
        colorScheme="blue"
        onClick={() => addToCart(product)}
      >
        {getLabel("addtocart")}
      </Button>
    );
  return (
    <HStack role="spinbutton" width="140px" justifyContent="space-between">
      <Button
        colorScheme="red"
        width="36px"
        height="32px"
        onClick={() => removeFromCart(product)}
      >
        -
      </Button>
      <Text minW="20px" textAlign="center">
        {cartItem.quantity}
      </Text>
      <Button
        colorScheme="green"
        width="36px"
        height="32px"
        onClick={() => addToCart(product)}
      >
        +
      </Button>
    </HStack>
  );
};

export default QuantitySelector;
