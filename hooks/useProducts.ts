import { Product } from "@/types/Product";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { z } from "zod";
import { ProductSchema } from "./useProduct";

const DEFAULT_PAGE_SIZE = 5;

interface useProductsReturn {
  originalData: Product[];
  data: Product[];
  totalCount: number;
  loadMore: () => void;
  hasMore: boolean;
  refresh: () => Promise<void>;
  isRefetching: boolean;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
}

interface useProductsParams {
  searchTerm?: string;
  category?: string;
  price?: {
    min: number;
    max: number;
  };
  rating?: number;
  pageSize?: number;
  initialPage?: number;
}

const ProductsSchema = z.array(ProductSchema);

export const useProducts = ({
  searchTerm,
  category,
  price,
  rating,
  pageSize = DEFAULT_PAGE_SIZE,
  initialPage = 1,
}: useProductsParams = {}): useProductsReturn => {
  const {
    data: allData,
    isLoading,
    isError,
    error,
    refetch,
    isRefetching,
  } = useQuery({
    queryKey: ["products"],
    queryFn: async (): Promise<Product[]> => {
      const response = await fetch("https://fakestoreapi.com/products");
      const json = await response.json();

      return ProductsSchema.parse(json);
    },
  });

  const [page, setPage] = useState(initialPage);

  useEffect(() => {
    setPage(initialPage);
  }, [searchTerm, category, price?.min, price?.max, initialPage]);

  const filteredData = useMemo(() => {
    if (!allData) return [];

    return allData.filter((product) => {
      const matchesSearchTerm = searchTerm
        ? product.title?.toLowerCase().includes(searchTerm.toLowerCase())
        : true;
      if (!matchesSearchTerm) return false;

      const matchesCategory = category
        ? product.category.toLowerCase() === category.toLowerCase()
        : true;
      if (!matchesCategory) return false;

      const matchesRating = rating ? product.rating.rate >= rating : true;
      if (!matchesRating) return false;

      const matchesPrice = price
        ? product.price >= price.min && product.price <= price.max
        : true;

      return matchesPrice;
    });
  }, [allData, searchTerm, category, price, rating]);

  const paginatedData = useMemo(() => {
    const endIndex = page * pageSize;
    return filteredData.slice(0, endIndex);
  }, [filteredData, page, pageSize]);

  const hasMore = filteredData.length > paginatedData.length;

  const loadMore = () => {
    if (isLoading) return;
    if (!hasMore) return;
    setPage((prevPage) => prevPage + 1);
  };

  const refresh = async () => {
    setPage(initialPage);
    await refetch();
  };

  return {
    originalData: allData || [],
    data: paginatedData || [],
    totalCount: filteredData.length,
    isLoading,
    isError,
    error: error as Error | null,
    loadMore,
    hasMore,
    refresh,
    isRefetching: !!isRefetching,
  };
};
