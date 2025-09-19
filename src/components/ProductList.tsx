import {
  Table,
  TableContainer,
  Tbody,
  Td,
  Text,
  Tfoot,
  Th,
  Thead,
  Tr,
} from "@chakra-ui/react";
import { Link } from "react-router-dom";
import useLanguage from "../hooks/useLanguage";
import useProducts from "../hooks/useProducts";
import useCartStore from "../store";
import QuantitySelector from "./QuantitySelector";

const ProductsList = () => {
  const { data: products, isLoading, error } = useProducts();
  const cartItems = useCartStore((s) => s.cartItems);
  const { getLabel } = useLanguage();

  if (isLoading) return <Text>{getLabel("productloading")}</Text>;
  if (error) return <Text color="red.500">{error.message}</Text>;
  if (!products || products.length === 0)
    return <Text>{getLabel("productfetchingerror")}</Text>;

  const totalPrice = cartItems
    .reduce((acc, item) => acc + (item.product.price || 0) * item.quantity, 0)
    .toFixed(2);

  return (
    <TableContainer
      display={"block"}
      maxWidth={{ base: "100%", md: "50%" }}
      maxHeight="800px"
      overflowX={"auto"}
      overflowY={"auto"}
      whiteSpace={"nowrap"}
      mt={10}
    >
      <Table variant="simple" colorScheme="gray">
        <Thead>
          <Tr>
            <Th fontSize={"md"} fontWeight={"bold"}>
              {getLabel("name")}
            </Th>
            <Th fontSize={"md"} fontWeight={"bold"}>
              {getLabel("price")}
            </Th>
            <Th></Th>
          </Tr>
        </Thead>
        <Tbody>
          {products.map((product) => (
            <Tr
              key={product.id}
              _hover={{ bg: "gray.50" }}
              borderBottom="1px solid"
            >
              <Td>
                <Link to={`/products/${product.id}`}>{product.name}</Link>
              </Td>
              <Td>${Number(product.price || 0).toFixed(2)}</Td>

              <Td>
                <QuantitySelector product={product} />
              </Td>
            </Tr>
          ))}
        </Tbody>
        <Tfoot>
          <Tr position="sticky" zIndex={1} bottom={0} bg="gray.100">
            <Td fontWeight="bold">{getLabel("totalprice")}</Td>
            <Td fontWeight="bold" colSpan={2}>
              ${totalPrice}
            </Td>
          </Tr>
        </Tfoot>
      </Table>
    </TableContainer>
  );
};

export default ProductsList;
