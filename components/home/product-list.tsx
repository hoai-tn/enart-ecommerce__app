import type { ApiProduct } from "@/services/api/types/product.types";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, View } from "react-native";
import { Card, Text, useTheme } from "react-native-paper";

interface ProductCardProps {
  product: ApiProduct;
}

function ProductCard({ product }: ProductCardProps) {
  const theme = useTheme();
  const router = useRouter();

  return (
    <Card
      style={styles.card}
      mode="elevated"
      onPress={() => router.push(`/product/${product.id}`)}
    >
      <View style={styles.imageContainer}>
        <Image
          source={product.thumbnailUrl}
          style={styles.image}
          contentFit="cover"
        />
        {product.isTrending && (
          <View
            style={[styles.badge, { backgroundColor: theme.colors.primary }]}
          >
            <Text style={styles.badgeText}>Trending</Text>
          </View>
        )}
      </View>
      <View style={styles.info}>
        <Text style={styles.productName} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={[styles.price, { color: theme.colors.primary }]}>
          {product.price.toLocaleString("vn-VN", {
            style: "currency",
            currency: "VND",
          })}
        </Text>
      </View>
    </Card>
  );
}

export default React.memo(ProductCard);

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 4,
    borderRadius: 10,
    overflow: "hidden",
  },
  imageContainer: {
    position: "relative",
  },
  image: {
    width: "100%",
    aspectRatio: 1,
    backgroundColor: "#f0f0f0",
  },
  badge: {
    position: "absolute",
    top: 6,
    left: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
  },
  info: {
    padding: 8,
    gap: 4,
  },
  productName: {
    fontSize: 13,
    fontWeight: "500",
    lineHeight: 18,
  },
  price: {
    fontSize: 15,
    fontWeight: "700",
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  metaText: {
    fontSize: 11,
    color: "#888",
  },
});
