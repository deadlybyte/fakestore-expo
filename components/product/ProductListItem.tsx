import { Product } from "@/types/Product";
import { formatPrice } from "@/utils/formatPrice";
import { Image } from "expo-image";
import { memo } from "react";
import { Text, View } from "react-native";
import colors from "tailwindcss/colors";
import { Rating } from "./Rating";

interface ProductListItemProps {
  product: Product;
}

export const ProductListItem = memo(function ProductListItem({
  product: { image, title, rating, price },
}: ProductListItemProps) {
  return (
    <View className="flex-row items-start gap-4 p-2">
      <Image
        source={{ uri: image }}
        contentFit="contain"
        style={{
          width: 96,
          height: 96,
          borderRadius: 8,
          backgroundColor: colors.gray[100],
        }}
      />
      <View className="flex-1 justify-center">
        <Text className="font-medium text-base">{title}</Text>
        <Text className="text-gray-600 mt-1">{formatPrice(price)}</Text>
        <View className="mt-2">
          <Rating rate={rating.rate} count={rating.count} />
        </View>
      </View>
    </View>
  );
});
