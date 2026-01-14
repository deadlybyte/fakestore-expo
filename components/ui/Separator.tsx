import { memo } from "react";
import { View } from "react-native";

export const Separator = memo(function Separator() {
  return <View className="h-px bg-gray-300 my-4" />;
});
