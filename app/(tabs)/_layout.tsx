import { selectTotalNumberOfItems } from "@/features/cartSlice";
import { useAppSelector } from "@/hooks/store";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Tabs } from "expo-router";
import colors from "tailwindcss/colors";

export default function TabLayout() {
  const numberOfCartItems = useAppSelector(selectTotalNumberOfItems);

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.blue[500],
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="(product)"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <FontAwesome size={28} name="home" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: "Cart",
          tabBarBadge: numberOfCartItems > 0 ? numberOfCartItems : undefined,
          tabBarIcon: ({ color }) => (
            <FontAwesome size={28} name="shopping-cart" color={color} />
          ),
          headerShown: true,
        }}
      />
    </Tabs>
  );
}
