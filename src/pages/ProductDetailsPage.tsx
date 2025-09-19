import { Box, Heading, Spinner, Text } from "@chakra-ui/react";
import { useParams } from "react-router-dom";
import QuantitySelector from "../components/QuantitySelector";
import useLanguage from "../hooks/useLanguage";
import useProduct from "../hooks/useProduct";


const ProductDetailsPage = () => {
  const { getLabel } = useLanguage();
  const params = useParams();
  const productId = parseInt(params.id!);
  const { data: product, error, isLoading } = useProduct(productId);

  if (isLoading) return <Spinner aria-label="loading" />;

  if (error) return <div>Error: {error.message}</div>;

  if (!product) return <div>{getLabel("productdetailspageerror")}</div>;

  return (
    <Box padding={3}>
      <Heading mb={4}>{product.name}</Heading>
      <Text fontSize="xl" mb={4}>
        ${product.price.toFixed(2)}
      </Text>
      <QuantitySelector product={product} />
    </Box>
  );
};

export default ProductDetailsPage;
