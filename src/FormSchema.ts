import { z } from "zod";

export const createProductSchema = (getLabel: (id: string) => string) =>
  z.object({
    name: z.string().nonempty(getLabel("zodnameerror")),
    price: z.preprocess(
      (val) => (val === "" || val === undefined ? NaN : Number(val)),
      z.number().positive(getLabel("zodpriceerrorpositive"))
    ),
    categoryId: z.preprocess(
      (val) => Number(val),
      z.number().positive(getLabel("zodcategoryiderror"))
    ),
  });

export type ProductFormData = z.infer<ReturnType<typeof createProductSchema>>;
