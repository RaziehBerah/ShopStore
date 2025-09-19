import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import useLanguage from "../hooks/useLanguage";

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();
  const { getLabel } = useLanguage();

  return useMutation({
    mutationFn: (productId: number | string) => axios.delete(`/products/${productId}`),
    onSuccess: () => {
      toast.success(getLabel("productUpdateSuccess")); 
      queryClient.invalidateQueries({ queryKey: ["products"] }); 
    },
    onError: (error: any) => {
      toast.error(`${getLabel("productUpdateError")}: ${error.message}`);
    },
  });
};
