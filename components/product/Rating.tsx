import { memo } from "react";
import { Text, TouchableOpacity, View } from "react-native";

interface RatingProps {
  rate: number;
  count?: number;
  highlight?: boolean;
  onPress?: () => void;
}

const renderStars = (rate: number, count?: number, highlight?: boolean) => (
  <View
    className={`flex-row items-center gap-2${highlight ? " border border-yellow-500 p-2 rounded" : null}`}
  >
    {Array.from({ length: Math.max(0, Math.floor(rate)) }, (_, index) => (
      <Text key={index}>⭐</Text>
    ))}
    {count && count > 0 && <Text>({count})</Text>}
  </View>
);

export const Rating = memo(function Rating({
  rate,
  count,
  highlight,
  onPress,
}: RatingProps) {
  return onPress ? (
    <TouchableOpacity
      onPress={onPress}
      className={`flex-row items-center gap-2 px-2`}
    >
      {renderStars(rate, count, highlight)}
    </TouchableOpacity>
  ) : (
    <View className="flex-row items-center gap-2">
      {renderStars(rate, count, highlight)}
    </View>
  );
});
