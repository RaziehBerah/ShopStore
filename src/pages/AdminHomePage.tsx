import { withAuthenticationRequired } from "@auth0/auth0-react";
import { Box, Button, Heading, Text, VStack } from "@chakra-ui/react";
import { Link } from "react-router-dom";
import useLanguage from "../hooks/useLanguage";


const AdminHomePage = withAuthenticationRequired(() => {
  const { getLabel } = useLanguage();

  return (
    <Box p={6}>
      <Heading as="h1" size="2xl" mb={4}>
        {getLabel("welcomeAdmin")}
      </Heading>
      <Text fontSize="md" mb={6}>
        {getLabel("adminAreaDescription")}
      </Text>

      <VStack gap={4} align="start">
        <Link to="/admin/products">
          <Button colorScheme="blue" width="200px">{getLabel("products")}</Button>
        </Link>
        <Link to="/admin/newProduct">
          <Button colorScheme="green"  width="200px">{getLabel("newproduct")}</Button>
        </Link>
      </VStack>
    </Box>
  );
});

export default AdminHomePage;
