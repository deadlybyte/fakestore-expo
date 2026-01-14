import { Button } from "@/components/ui/Button";
import { memo, useState } from "react";
import { Text, View } from "react-native";

interface AddToCartButtonProps {
  onPress: (quantity: number) => void;
}

export const AddToCartButton = memo(function AddToCart({
  onPress,
}: AddToCartButtonProps) {
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    onPress(quantity);
    setQuantity(1);
  };

  return (
    <View className="items-center flex-row gap-2">
      <Button
        title="-"
        onPress={() => setQuantity(Math.max(1, quantity - 1))}
      />
      <Text>{quantity}</Text>
      <Button title="+" onPress={() => setQuantity(quantity + 1)} />
      <Button title="Add to Cart" onPress={handleAddToCart} />
    </View>
  );
});
