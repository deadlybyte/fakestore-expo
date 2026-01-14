import { memo } from "react";
import { Text, View } from "react-native";

export const ProductListEmpty = memo(function ProductListEmpty() {
  return (
    <View>
      <Text className="text-center text-gray-500 mt-10">
        No products found.
      </Text>
    </View>
  );
});
