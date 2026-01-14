import { Product } from "@/types/Product";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Link } from "expo-router";
import { type ReactElement, useCallback, useRef } from "react";
import { FlatList, RefreshControl } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ProductListEmpty } from "./ProductListEmpty";
import { ProductListItem } from "./ProductListItem";

interface ProductListProps {
  products: Product[];
  ListFooter: ReactElement;
  onEndReached: () => void;
  onEndReachedDebounceMs?: number;
  refreshing?: boolean;
  onRefresh?: () => void;
}

export const ProductList = ({
  products,
  onEndReached,
  ListFooter,
  onEndReachedDebounceMs,
  onRefresh,
  refreshing,
}: ProductListProps) => {
  const tabBarHeight = useBottomTabBarHeight();
  const { bottom } = useSafeAreaInsets();

  const lastCalledRef = useRef<number | null>(null);
  const delay = onEndReachedDebounceMs ?? 500;

  const handleEndReached = useCallback(() => {
    const now = Date.now();
    if (lastCalledRef.current && now - lastCalledRef.current < delay) return;
    lastCalledRef.current = now;
    onEndReached();
  }, [onEndReached, delay]);

  const renderItem = useCallback(
    ({ item: product }: { item: Product }) => (
      <Link
        key={product.id}
        href={{
          pathname: "/(tabs)/(product)/[id]",
          params: { id: product.id },
        }}
      >
        <ProductListItem product={product} />
      </Link>
    ),
    []
  );

  const keyExtractor = useCallback((item: Product) => item.id.toString(), []);

  const refreshControl = useCallback(() => {
    if (onRefresh) {
      return <RefreshControl refreshing={!!refreshing} onRefresh={onRefresh} />;
    } else {
      return undefined;
    }
  }, [onRefresh, refreshing]);

  return (
    <FlatList
      contentContainerClassName="p-4"
      contentContainerStyle={{ paddingBottom: tabBarHeight + bottom + 60 }}
      data={products}
      renderItem={renderItem}
      ListEmptyComponent={<ProductListEmpty />}
      keyExtractor={keyExtractor}
      initialNumToRender={5}
      onEndReached={handleEndReached}
      onEndReachedThreshold={0.5}
      windowSize={5}
      removeClippedSubviews
      ListFooterComponent={ListFooter}
      refreshControl={refreshControl()}
    />
  );
};
