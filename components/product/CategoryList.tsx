import { memo } from "react";
import { FlatList } from "react-native";
import { Pill } from "../ui/Pill";

interface CategoryListProps {
  categories: string[];
  selectedCategories: string[];
  setSelectedCategories: (categories: string[]) => void;
}

export const CategoryList = memo(function CategoryList({
  categories,
  selectedCategories,
  setSelectedCategories,
}: CategoryListProps) {
  const renderCategory = ({ item: category }: { item: string }) => {
    return (
      <Pill
        onPress={() => setSelectedCategories([category])}
        variant={
          category === (selectedCategories[0] ?? "") ? "solid" : "outline"
        }
        title={category || "All"}
      />
    );
  };

  return (
    <FlatList
      contentContainerClassName="flex-row gap-x-3 p-4"
      horizontal
      className="flex-row gap-x-3"
      data={["", ...categories]}
      renderItem={renderCategory}
      keyExtractor={(item) => item || "all"}
    />
  );
});
