import { Button } from "@/components/ui/Button";
import {
  resetCart,
  selectCartItems,
  selectTotalPrice,
} from "@/features/cartSlice";
import { useAppDispatch, useAppSelector } from "@/hooks/store";
import { type CartItem as CartItemType } from "@/types/CartItem";
import { formatPrice } from "@/utils/formatPrice";
import { useCallback } from "react";
import { FlatList, Text } from "react-native";
import { CartItem } from "./CartItem";
import { Empty } from "./Empty";

export const Cart = () => {
  const cartItems = useAppSelector(selectCartItems);
  const totalPrice = useAppSelector(selectTotalPrice);

  const appDispatch = useAppDispatch();

  const renderItem = useCallback(
    ({ item }: { item: CartItemType }) => <CartItem item={item} />,
    []
  );

  const keyExtractor = useCallback(
    (item: CartItemType) => item.product.id.toString(),
    []
  );

  const handleClearCart = useCallback(() => {
    appDispatch(resetCart());
  }, [appDispatch]);

  if (cartItems.length === 0) {
    return <Empty />;
  }

  return (
    <FlatList
      contentContainerClassName="p-4 gap-y-4"
      data={cartItems}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      ListHeaderComponent={
        <Button
          className="justify-center bg-red-800"
          title="Clear Cart"
          onPress={handleClearCart}
        />
      }
      ListFooterComponent={
        <Text className="text-right text-lg font-semibold">
          Total Price: {formatPrice(totalPrice)}
        </Text>
      }
    />
  );
};
