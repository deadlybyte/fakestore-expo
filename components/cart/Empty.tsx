import { Link } from "expo-router";
import { memo } from "react";
import { Text, View } from "react-native";

export const Empty = memo(function Empty() {
  return (
    <View className="gap-4 items-center mt-10">
      <Text className="text-center text-gray-500">Your cart is empty</Text>
      <Link
        className="justify-center bg-blue-500"
        href="/(tabs)/(product)"
        asChild
      >
        <Text className="text-white px-4 py-2">Continue Shopping</Text>
      </Link>
    </View>
  );
});
