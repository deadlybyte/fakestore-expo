import { memo } from "react";
import { Text, TouchableOpacity } from "react-native";

interface PillProps {
  title: string;
  onPress?: () => void;
  variant: "outline" | "solid";
}

export const Pill = memo(function Pill({
  title,
  onPress,
  variant = "solid",
}: PillProps) {
  const className =
    variant === "solid"
      ? "bg-blue-500 text-white"
      : "border bg-white border-gray-300 text-gray-700";
  const textColor = variant === "solid" ? "text-white" : "text-black";
  return (
    <TouchableOpacity
      className={`rounded-full border px-4 py-2 ${className}`}
      onPress={onPress}
    >
      <Text className={`capitalize ${textColor}`}>{title}</Text>
    </TouchableOpacity>
  );
});
