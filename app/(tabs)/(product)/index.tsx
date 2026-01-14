import { CategoryList } from "@/components/product/CategoryList";
import { ProductList } from "@/components/product/ProductList";
import { SearchText } from "@/components/SearchText";
import { Button } from "@/components/ui/Button";
import {
  selectPriceRange,
  selectRating,
  selectSearchTerm,
  selectSelectedCategories,
  setSearchTerm,
  setSelectedCategories,
} from "@/features/filterSlice";
import { useAppDispatch, useAppSelector } from "@/hooks/store";
import { useCategories } from "@/hooks/useCategories";
import { useProducts } from "@/hooks/useProducts";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ActivityIndicator, Text, View } from "react-native";
import colors from "tailwindcss/colors";

const ProductsScreen = () => {
  const searchTerm = useAppSelector(selectSearchTerm);
  const selectedCategories = useAppSelector(selectSelectedCategories);
  const selectedPriceRange = useAppSelector(selectPriceRange);
  const selectedRating = useAppSelector(selectRating);
  const dispatch = useAppDispatch();

  const { data, hasMore, loadMore, isLoading, isError, refresh, isRefetching } =
    useProducts({
      searchTerm,
      category: selectedCategories![0] ?? "",
      price: selectedPriceRange,
      rating: selectedRating,
    });
  const { data: cateogries, isLoading: isLoadingCategories } = useCategories();
  const router = useRouter();

  const handleOpenFilter = () => {
    router.navigate("/filter");
  };

  if (isLoading) {
    return (
      <ActivityIndicator
        size="large"
        color={colors.blue[500]}
        className="my-4"
      />
    );
  }

  if (isError) {
    return (
      <Text className="font-semibold text-center text-red-500 mt-10">
        Error: An error occurred while loading products.
      </Text>
    );
  }

  const ListFooter = () => {
    if (!isLoading) return null;
    return <ActivityIndicator size="large" color="blue" className="my-4" />;
  };

  const handleEndReached = () => {
    if (!isLoading && hasMore) {
      loadMore();
    }
  };

  return (
    <View>
      <View>
        <View className="flex-row items-center gap-2 px-4">
          <View className="flex-1">
            <SearchText
              onChangeText={(searchTerm) => dispatch(setSearchTerm(searchTerm))}
            />
          </View>
          <Button
            icon={<Ionicons name="filter" size={24} color="white" />}
            onPress={handleOpenFilter}
          />
        </View>
        {isLoadingCategories ? (
          <ActivityIndicator size="small" color="blue" />
        ) : (
          <CategoryList
            categories={cateogries}
            selectedCategories={selectedCategories!}
            setSelectedCategories={(categories) =>
              dispatch(setSelectedCategories(categories))
            }
          />
        )}
      </View>
      <ProductList
        products={data}
        onEndReached={handleEndReached}
        ListFooter={<ListFooter />}
        refreshing={isRefetching}
        onRefresh={refresh}
      />
    </View>
  );
};

export default ProductsScreen;
