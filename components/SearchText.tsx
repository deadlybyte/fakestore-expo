import { memo } from "react";
import { TextInput } from "react-native";
import { useDebouncedCallback } from "use-debounce";

interface SearchTextProps {
  onChangeText: (text: string) => void;
}

export const SearchText = memo(function SearchText({
  onChangeText,
}: SearchTextProps) {
  const debounced = useDebouncedCallback((value) => onChangeText(value), 1000);

  return (
    <TextInput
      className="bg-white border-gray-700 border p-3 rounded-md m-4 mx-2 text-color-grey"
      autoComplete="off"
      autoCapitalize="none"
      placeholder="Search for a Product"
      onChangeText={(text) => debounced(text)}
      clearButtonMode="always"
    ></TextInput>
  );
});
