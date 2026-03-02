import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import React, { ComponentProps } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Text, useTheme } from "react-native-paper";

interface CategoryItem {
  id: string;
  name: string;
  icon: ComponentProps<typeof MaterialIcons>["name"];
}

const categories: CategoryItem[] = [
  { id: "1", name: "iPhone", icon: "phone-iphone" },
  { id: "2", name: "Samsung", icon: "smartphone" },
  { id: "3", name: "Macbook", icon: "laptop-mac" },
  { id: "4", name: "Dell", icon: "laptop" },
  { id: "5", name: "Asus", icon: "laptop-chromebook" },
  { id: "6", name: "Airpod", icon: "headset" },
  { id: "7", name: "Tablets", icon: "tablet-mac" },
];

export default function CategoryList() {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {categories.map((category) => (
          <View key={category.id} style={styles.categoryItem}>
            <View style={styles.iconSquare}>
              <MaterialIcons
                name={category.icon}
                size={26}
                color={theme.colors.primary}
              />
            </View>
            <Text style={styles.categoryName} numberOfLines={1}>
              {category.name}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
    backgroundColor: "#f5f1f1",
    margin: 5,
    borderRadius: 12,
  },
  sectionTitle: {
    fontWeight: "700",
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  scrollContent: {
    paddingHorizontal: 12,
    gap: 4,
  },
  categoryItem: {
    alignItems: "center",
    width: 72,
  },
  iconSquare: {
    width: 52,
    height: 52,
    borderRadius: 15,
    backgroundColor: "#ffffff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 6,
  },
  categoryName: {
    fontSize: 12,
    textAlign: "center",
  },
});
