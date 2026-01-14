import { useQuery } from "@tanstack/react-query";

interface useCategoriesReturn {
  data: string[];
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
}

export const useCategories = (): useCategoriesReturn => {
  const { isLoading, data } = useQuery({
    queryKey: ["categories"],
    queryFn: async (): Promise<string[]> => {
      const response = await fetch(
        "https://fakestoreapi.com/products/categories"
      );
      const json = await response.json();

      return json;
    },
  });

  return {
    data: data || [],
    isLoading,
    isError: false,
    error: null,
  };
};
