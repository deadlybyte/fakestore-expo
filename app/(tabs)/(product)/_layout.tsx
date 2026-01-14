import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack screenOptions={{ headerShown: true }}>
      <Stack.Screen name="index" options={{ headerTitle: "Products" }} />
      <Stack.Screen
        name="[id]"
        options={{
          headerBackButtonDisplayMode: "minimal",
          headerTitle: "Product Details",
        }}
      />
    </Stack>
  );
}
