import { withAuthenticationRequired } from "@auth0/auth0-react";
import {
    Box,
    Button,
    IconButton,
    Table,
    TableContainer,
    Tbody,
    Td,
    Text,
    Th,
    Thead,
    Tooltip,
    Tr,
} from "@chakra-ui/react";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { Link } from "react-router-dom";

import { useDeleteProduct } from "../hooks/useDeleteProduct";
import useLanguage from "../hooks/useLanguage";
import useProducts from "../hooks/useProducts";
import useCartStore from "../store";


const AdminProductsListPage = withAuthenticationRequired(() => {
  const { currentLanguage } = useLanguage();
  const { data: products, isLoading, error } = useProducts();
  const cartItems = useCartStore((s) => s.cartItems);
  const { getLabel } = useLanguage();
  const deletProduct = useDeleteProduct();

  if (isLoading) return <Text>{getLabel("productloading")}</Text>;
  if (error) return <Text color="red.500">{error.message}</Text>;
  if (!products || products.length === 0)
    return <Text>{getLabel("productfetchingerror")}</Text>;

  return (
    <Box padding={5}>
      <Link to={"/admin/newProduct"}>
        <Button width="140px" height="32px" colorScheme="green">
          {getLabel("newproduct")}
        </Button>
      </Link>
      <TableContainer
        display={"block"}
        maxW={{ base: "100%", md: "50%" }}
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
              <Th></Th>
            </Tr>
          </Thead>
          <Tbody>
            {products.map((product) => (
              <Tr key={product.id} _hover={{ bg: "gray.50" }}>
                <Td>{product.name}</Td>
                <Td>${Number(product.price || 0).toFixed(2)}</Td>
                <Td>
                  <Link to={`/admin/products/${product.id}`}>
                    <Tooltip label={getLabel("edit")}>
                      <IconButton
                        aria-label={getLabel("edit")}
                        icon={<FiEdit />}
                        colorScheme="blue"
                      />
                    </Tooltip>
                  </Link>
                </Td>
                <Td>
                  <Tooltip label={getLabel("delete")}>
                    <IconButton
                      aria-label={getLabel("delete")}
                      icon={<FiTrash2 />}
                      colorScheme="red"
                      onClick={() =>
                        confirm(
                          `${getLabel("deleteConfirm")} ${product.name}?`
                        ) && deletProduct.mutate(product.id)
                      }
                    />
                  </Tooltip>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </TableContainer>
    </Box>
  );
});

export default AdminProductsListPage;
