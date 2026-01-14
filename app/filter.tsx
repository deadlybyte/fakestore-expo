import { Rating } from "@/components/product/Rating";
import { Button } from "@/components/ui/Button";
import { Pill } from "@/components/ui/Pill";
import { Separator } from "@/components/ui/Separator";
import {
  clearFilters,
  selectPriceRange,
  selectRating,
  selectSelectedCategories,
  setFilters,
} from "@/features/filterSlice";
import { useAppDispatch, useAppSelector } from "@/hooks/store";
import { useCategories } from "@/hooks/useCategories";
import Slider from "@react-native-community/slider";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import colors from "tailwindcss/colors";

const FilterModal = () => {
  const selectedCategoriesState = useAppSelector(selectSelectedCategories);
  const selectedPriceRange = useAppSelector(selectPriceRange);
  const selecedtRating = useAppSelector(selectRating);
  const { data: categories } = useCategories();
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    selectedCategoriesState || []
  );
  const [priceRange, setPriceRange] = useState<{
    min: number;
    max: number;
  } | null>(selectedPriceRange || null);
  const [rating, setRating] = useState<number | null>(selecedtRating || null);

  const showClear = useMemo(() => {
    return Boolean(
      priceRange?.min! > 0 ||
      priceRange?.max! > 0 ||
      selectedCategories?.length ||
      rating
    );
  }, [priceRange, rating, selectedCategories]);
  const router = useRouter();

  const dispatch = useAppDispatch();

  const handleApplyFilters = () => {
    const hasCategories = Boolean(selectedCategories?.length);
    const hasPrice =
      Boolean(priceRange) &&
      (priceRange!.min !== undefined || priceRange!.max !== undefined);
    const hasRating = Boolean(rating);

    if (!hasCategories && !hasPrice && !hasRating) {
      dispatch(clearFilters());
    } else {
      dispatch(
        setFilters({
          selectedCategories,
          priceRange: priceRange!,
          rating: rating!,
        })
      );
    }

    router.dismiss();
  };

  const handleClearFilters = () => {
    dispatch(clearFilters());
    setSelectedCategories([]);
    setPriceRange(null);
    setRating(null);
  };

  const handleSelectedCategory = (category: string) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories((prev) => prev.filter((cat) => cat !== category));
    } else {
      setSelectedCategories((prev) => [category]);
    }
  };

  return (
    <ScrollView className="m-4">
      <Text className="text-lg font-bold">Categories</Text>
      <View className="flex-row flex-wrap gap-2">
        {categories &&
          categories.map((category) => (
            <Pill
              title={category}
              key={category}
              variant={
                selectedCategories.includes(category) ? "solid" : "outline"
              }
              onPress={() => handleSelectedCategory(category)}
            />
          ))}
      </View>
      <Separator />
      <View className="flex-1 flex-row gap-2 items-baseline">
        <Text className="text-lg font-bold">Price Range</Text>
        {priceRange?.max ? (
          <Text className="text-sm">($0-{priceRange.max})</Text>
        ) : null}
      </View>
      <Slider
        style={{ width: "100%", height: 40 }}
        minimumValue={0}
        maximumValue={1000}
        minimumTrackTintColor={colors.gray[500]}
        maximumTrackTintColor={colors.black}
        step={1}
        lowerLimit={0}
        upperLimit={1000}
        onValueChange={(value) =>
          setPriceRange({ min: 0, max: Math.round(value) })
        }
        value={priceRange?.max || 0}
      />
      <Separator />
      <View className="gap-y-2">
        <View className="flex-row items-baseline">
          <Text className="text-lg font-bold">Ratings</Text>
          <Text className="text-sm"> (upto)</Text>
        </View>
        <View className="justify-between gap-y-2">
          {Array.from({ length: 5 }, (_, i) => i + 1)
            .reverse()
            .map((rate) => (
              <Rating
                onPress={() => setRating(rate)}
                highlight={rating === rate}
                rate={rate}
                key={rate}
              />
            ))}
        </View>
      </View>
      <Separator />
      <View className="flex-row items-center mt-4 px-4">
        {showClear && (
          <Button
            className="bg-red-500 border"
            title="Clear Filters"
            onPress={handleClearFilters}
          />
        )}
        <Button
          className="ml-auto"
          title="Apply Filters"
          onPress={handleApplyFilters}
        />
      </View>
    </ScrollView>
  );
};

export default FilterModal;
