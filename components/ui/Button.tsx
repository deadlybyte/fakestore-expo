import { memo } from "react";
import { Text, TouchableOpacity, View } from "react-native";

interface ButtonProps {
  title?: string;
  icon?: React.ReactNode;
  onPress: () => void;
  className?: string;
}

export const Button = memo(function Button({
  title,
  icon,
  onPress,
  className,
}: ButtonProps) {
  return (
    <TouchableOpacity
      className={`flex-row items-center rounded bg-blue-500 px-3 py-2 ${className}`}
      onPress={onPress}
    >
      {title ? <Text className="text-white text-center">{title}</Text> : null}
      {icon ? <View className="">{icon}</View> : null}
    </TouchableOpacity>
  );
});
