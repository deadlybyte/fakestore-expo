import { addToCart } from "@/features/cartSlice";
import { useAppDispatch } from "@/hooks/store";
import { Product } from "@/types/Product";
import { formatPrice } from "@/utils/formatPrice";
import { Image } from "expo-image";
import { useCallback } from "react";
import { ScrollView, Text, View } from "react-native";
import colors from "tailwindcss/colors";
import { AddToCartButton } from "./AddToCartButton";
import { Rating } from "./Rating";

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({
  product,
  product: { image, category, description, rating, title, price },
}: ProductCardProps) => {
  const appDispatch = useAppDispatch();

  const handleAddToCart = useCallback(
    (quantity: number) => {
      appDispatch(addToCart({ product, quantity }));
    },
    [appDispatch, product]
  );

  return (
    <ScrollView contentContainerClassName="p-4 pb-[100px] gap-y-2">
      <Text className="font-bold text-xl">{title}</Text>
      <Text className="capitalize text-sm">{category}</Text>
      <Rating rate={rating.rate} count={rating.count} />
      <Text className="font-bold text-lg">{formatPrice(price)}</Text>
      <Image
        source={{ uri: image }}
        contentFit="contain"
        style={{
          width: "100%",
          aspectRatio: 1,
          backgroundColor: colors.gray[100],
        }}
      />
      <View>
        <AddToCartButton onPress={handleAddToCart} />
      </View>
      <Text className="font-bold text-lg">Product Description</Text>
      <Text className="text-base">{description}</Text>
    </ScrollView>
  );
};
