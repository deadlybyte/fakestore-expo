import { Button } from "@/components/ui/Button";
import { memo } from "react";
import { Text, View } from "react-native";

interface QuantityButtonProps {
  onIncrease: () => void;
  onDecrease: () => void;
  quantity: number;
}

export const QuantityButton = memo(function QuantityButton({
  onDecrease,
  onIncrease,
  quantity,
}: QuantityButtonProps) {
  return (
    <View className="flex-row items-center gap-2">
      <Text>Qty</Text>
      <Button title="-" onPress={onDecrease} />
      <Text>{quantity}</Text>
      <Button title="+" onPress={onIncrease} />
    </View>
  );
});
