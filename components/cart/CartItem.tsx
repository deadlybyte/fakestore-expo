import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from "@/features/cartSlice";
import { useAppDispatch } from "@/hooks/store";
import { CartItem as CartItemType } from "@/types/CartItem";
import { Image } from "expo-image";
import { useCallback } from "react";
import { Text, View } from "react-native";
import colors from "tailwindcss/colors";
import { QuantityButton } from "./QuantityButton";

interface CartItemProps {
  item: CartItemType;
}

export const CartItem = ({
  item: {
    product: { image, title },
    product,
    quantity,
  },
}: CartItemProps) => {
  const appDispatch = useAppDispatch();

  const handleRemoveCartItem = useCallback(
    () => appDispatch(removeFromCart(product)),
    [appDispatch, product]
  );

  const handleDecreaseQuantity = useCallback(() => {
    if (quantity === 1) {
      return handleRemoveCartItem();
    }
    return appDispatch(decreaseQuantity(product));
  }, [appDispatch, product, quantity, handleRemoveCartItem]);

  const handleIncreaseQuantity = useCallback(
    () => appDispatch(increaseQuantity(product)),
    [appDispatch, product]
  );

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
      <View className="flex-1">
        <Text className="font-medium">{title}</Text>
        <View className="mt-2">
          <QuantityButton
            quantity={quantity}
            onDecrease={handleDecreaseQuantity}
            onIncrease={handleIncreaseQuantity}
          />
        </View>
      </View>
    </View>
  );
};
