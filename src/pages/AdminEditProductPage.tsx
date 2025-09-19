import { withAuthenticationRequired } from "@auth0/auth0-react";
import { Text } from "@chakra-ui/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import useLanguage from "../hooks/useLanguage";
import useProduct from "../hooks/useProduct";
import { ProductFormData } from "../FormSchema";
import ProductForm from "../components/ProductForm";


const AdminEditProductPage = withAuthenticationRequired(() => {
  const { getLabel } = useLanguage();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const params = useParams();
  const productId = parseInt(params.id!);


  const { data: product, isLoading, error } = useProduct(productId);

  const mutation = useMutation({
    mutationFn: (updatedProduct: ProductFormData) =>
      axios.put(`/products/${productId}`, updatedProduct),
    onSuccess: () => {
      toast.success(getLabel("productUpdateSuccess"));
      queryClient.invalidateQueries({ queryKey: ["products"] });
      navigate("/admin/products");
    },
    onError: (error: any) => {
      toast.error(`${getLabel("productUpdateError")}: ${error.message}`);
    },
  });

  const handleSubmit = (data: ProductFormData) => {
    mutation.mutate(data);
  };

  if (isLoading) return <Text>{getLabel("productloading")}</Text>;
  if (error) return <Text>{getLabel("productfetchingerror")}</Text>;
  if (!product) return <Text>{getLabel("productNotFound")}</Text>;

  return <ProductForm onSubmit={handleSubmit} product={product} />;
});

export default AdminEditProductPage;
