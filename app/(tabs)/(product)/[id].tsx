import { ProductCard } from "@/components/product/ProductCard";
import { useProduct } from "@/hooks/useProduct";
import { useLocalSearchParams } from "expo-router";
import { ActivityIndicator, Text } from "react-native";
import colors from "tailwindcss/colors";

const ProductDetail = () => {
  const { id } = useLocalSearchParams();
  const { data, isLoading, isError } = useProduct(Number(id));

  if (isLoading) {
    return (
      <ActivityIndicator
        size="large"
        color={colors.blue[500]}
        className="my-4"
      />
    );
  }

  if (isError) {
    return (
      <Text className="text-center text-red-500 mt-10">
        Error loading product.
      </Text>
    );
  }

  if (!data) {
    return (
      <Text className="text-center text-gray-500 mt-10">
        Product not found.
      </Text>
    );
  }

  return <ProductCard product={data} />;
};

export default ProductDetail;
