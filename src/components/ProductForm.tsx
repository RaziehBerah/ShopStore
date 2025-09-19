import { Box, Button, FormControl, FormErrorMessage, FormLabel, Input, Select, Text } from "@chakra-ui/react";
import { Controller, useForm } from "react-hook-form";
import useCategories from "../hooks/useCategories";
import useLanguage from "../hooks/useLanguage";
import { zodResolver } from "@hookform/resolvers/zod";
import { Product } from "../entities";
import { createProductSchema, ProductFormData } from "../FormSchema";


interface Props {
  product?: Product;
  onSubmit: (data: ProductFormData) => void;
}

const ProductForm = ({ product, onSubmit }: Props) => {
  const { getLabel, currentLanguage } = useLanguage();
  const { data: categories, isLoading, error } = useCategories();

  const productSchema = createProductSchema(getLabel);

  const { register, handleSubmit, control, formState: { errors } } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema) as any,
    defaultValues: product,
  });

  if (isLoading) return <Text>{getLabel("productloading")}</Text>;
  if (error) return <Text>{getLabel("productfetchingerror")}</Text>;

  return (
    <Box maxW="500px" mx="auto" mt={10} p={6} borderWidth={1} borderRadius="lg" boxShadow="md">
      <form onSubmit={handleSubmit(onSubmit)}>
        
        <FormControl isInvalid={!!errors.name} mb={4}>
          <FormLabel>{getLabel("name")}</FormLabel>
          <Input {...register("name")} />
          <FormErrorMessage>{errors.name?.message}</FormErrorMessage>
        </FormControl>

       
        <FormControl isInvalid={!!errors.price} mb={4}>
          <FormLabel>{getLabel("price")}</FormLabel>
          <Input type="number" {...register("price", { valueAsNumber: true })} />
          <FormErrorMessage>{errors.price?.message}</FormErrorMessage>
        </FormControl>

       
        <FormControl isInvalid={!!errors.categoryId} mb={4}>
          <FormLabel>{getLabel("category")}</FormLabel>
          <Controller
            name="categoryId"
            control={control}
            render={({ field }) => (
              <Select
                placeholder={getLabel("placeholderCategory")}
                value={field.value?.toString() || ""}
                onChange={(e) => field.onChange(Number(e.target.value))}
                pr={currentLanguage === "en" ? 0 : 3}
              >
                {categories?.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </Select>
            )}
          />
          <FormErrorMessage>{errors.categoryId?.message}</FormErrorMessage>
        </FormControl>

        <Button type="submit" colorScheme="blue">{getLabel("submit")}</Button>
      </form>
    </Box>
  );
};

export default ProductForm;
