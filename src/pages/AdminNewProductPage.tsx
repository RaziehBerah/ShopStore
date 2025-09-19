import { withAuthenticationRequired } from "@auth0/auth0-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import useLanguage from "../hooks/useLanguage";
import { ProductFormData } from "../FormSchema";
import ProductForm from "../components/ProductForm";

const AdminNewProductPage = withAuthenticationRequired(() => {
  const { getLabel } = useLanguage();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: (newProduct: ProductFormData) =>
      axios.post("/products", newProduct),
    onSuccess: () => {
      toast.success(getLabel("productUpdateSuccess"));
      queryClient.invalidateQueries({ queryKey: ["products"] });
      navigate("/admin/products");
    },
    onError: (error: any) => {
      toast.error(`${getLabel("productUpdateError")}: ${error.message}`);
    },
  });


  const handleSubmit = (data: ProductFormData) => mutation.mutate(data);

  return <ProductForm onSubmit={handleSubmit} />;
});

export default AdminNewProductPage;
