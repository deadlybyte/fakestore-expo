import { Product } from "@/types/Product";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";

interface useProductReturn {
  data: Product;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
}

export const ProductSchema = z.object({
  id: z.number(),
  title: z.string(),
  price: z.number(),
  description: z.string(),
  category: z.string(),
  image: z.string(),
  rating: z.object({
    rate: z.number(),
    count: z.number(),
  }),
});

export const useProduct = (id: number): useProductReturn => {
  const {
    data: product,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["product", id],
    queryFn: async (): Promise<Product> => {
      const response = await fetch(`https://fakestoreapi.com/products/${id}`);
      const json = await response.json();

      return ProductSchema.parse(json);
    },
  });

  return {
    data: product!,
    isLoading,
    isError,
    error,
  };
};
