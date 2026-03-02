import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  ScrollView,
  Share,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import { Appbar, Button, Chip, Text, useTheme } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import RenderHtml from "react-native-render-html";

import ImageCarousel from "@/components/ui/image-carousel";
import { getProductById } from "@/services/api/products.api";
import type { ApiProduct } from "@/services/api/types/product.types";
import { useCartStore } from "@/store/cart";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { width: contentWidth } = useWindowDimensions();

  const [product, setProduct] = useState<ApiProduct | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    if (!id) return;

    let cancelled = false;

    async function fetchProduct() {
      try {
        setIsLoading(true);
        setError(null);
        const data = await getProductById(id);
        if (!cancelled) {
          setProduct(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load product"
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    fetchProduct();

    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleShare = useCallback(async () => {
    if (!product) return;
    await Share.share({
      message: `Check out ${product.name} - ${product.price.toLocaleString("vn-VN", { style: "currency", currency: "VND" })}`,
    });
  }, [product]);

  const handleAddToCart = useCallback(() => {
    if (!product) return;
    addItem({
      id: product.id,
      productId: Number(product.id),
      image: product.thumbnailUrl ?? "",
      title: product.name,
      price: product.price,
    });
    router.navigate("/(tabs)/cart");
  }, [product, addItem, router]);

  const handleBuyNow = useCallback(() => {
    if (!product) return;
    addItem({
      id: product.id,
      productId: Number(product.id),
      image: product.thumbnailUrl ?? "",
      title: product.name,
      price: product.price,
    });
    // Navigate to checkout or cart
    router.navigate("/(tabs)/cart");
  }, [product, addItem, router]);

  if (isLoading) {
    return (
      <View style={styles.notFound}>
        <Appbar.Header>
          <Appbar.BackAction onPress={() => router.back()} />
          <Appbar.Content title="" />
        </Appbar.Header>
        <View style={styles.notFoundContent}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
        </View>
      </View>
    );
  }

  if (error || !product) {
    return (
      <View style={styles.notFound}>
        <Appbar.Header>
          <Appbar.BackAction onPress={() => router.back()} />
          <Appbar.Content title="" />
        </Appbar.Header>
        <View style={styles.notFoundContent}>
          <Text>{error ?? "Product not found"}</Text>
        </View>
      </View>
    );
  }

  const images =
    product.catalogImagesUrl.length > 0
      ? product.catalogImagesUrl
      : product.thumbnailUrl
        ? [product.thumbnailUrl]
        : [];

  return (
    <View style={styles.screen}>
      {/* Header */}
      <Appbar.Header>
        <Appbar.BackAction onPress={() => router.back()} />
        <Appbar.Content title="" />
        <Appbar.Action icon="share-variant" onPress={handleShare} />
        <Appbar.Action
          icon="cart-outline"
          onPress={() => router.navigate("/(tabs)/cart")}
        />
      </Appbar.Header>

      {/* Scrollable content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Image slider */}
        <ImageCarousel
          data={images}
          renderItem={({ item }) => (
            <Image
              source={item}
              style={styles.productImage}
              contentFit="cover"
            />
          )}
        />

        {/* Product info */}
        <View style={styles.infoSection}>
          <Text style={[styles.price, { color: theme.colors.primary }]}>
            {product.price.toLocaleString("vn-VN", {
              style: "currency",
              currency: "VND",
            })}
          </Text>

          <Text style={styles.title}>{product.name}</Text>

          {/* Meta chips */}
          <View style={styles.chipRow}>
            {product.condition && (
              <Chip compact style={styles.chip}>
                {product.condition}
              </Chip>
            )}
            {product.brand && (
              <Chip compact style={styles.chip}>
                {product.brand.name}
              </Chip>
            )}
            {product.category && (
              <Chip compact style={styles.chip}>
                {product.category.name}
              </Chip>
            )}
          </View>

          {/* Stats row */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <MaterialIcons name="star" size={16} color="#f5a623" />
              <Text style={styles.statText}>
                {parseFloat(product.rating).toFixed(1)} ({product.ratingCount})
              </Text>
            </View>
            <View style={styles.statItem}>
              <MaterialIcons name="favorite" size={16} color="#e0e0e0" />
              <Text style={styles.statText}>{product.likesCount}</Text>
            </View>
            <View style={styles.statItem}>
              <MaterialIcons name="visibility" size={16} color="#aaa" />
              <Text style={styles.statText}>{product.viewCount}</Text>
            </View>
          </View>
        </View>

        {/* Voucher section */}
        <View style={styles.voucherSection}>
          <View style={styles.voucherRow}>
            <MaterialIcons
              name="confirmation-number"
              size={20}
              color={theme.colors.primary}
            />
            <Text style={styles.voucherText}>Voucher available</Text>
            <MaterialIcons name="chevron-right" size={20} color="#aaa" />
          </View>
        </View>

        {/* Description */}
        <View style={styles.descriptionSection}>
          <Text style={styles.descriptionTitle}>Description</Text>
          <RenderHtml
            contentWidth={contentWidth - 32}
            source={{ html: product.description }}
            tagsStyles={htmlTagStyles}
          />
        </View>

        {/* Seller notes */}
        {product.sellerNotes && (
          <View style={styles.descriptionSection}>
            <Text style={styles.descriptionTitle}>Seller Notes</Text>
            <Text style={styles.descriptionText}>{product.sellerNotes}</Text>
          </View>
        )}

        {/* Bottom spacing for the fixed bar */}
        <View style={{ height: 80 }} />
      </ScrollView>

      {/* Bottom bar */}
      <View style={[styles.bottomBar, { paddingBottom: insets.bottom || 12 }]}>
        <Button
          mode="outlined"
          icon="cart-plus"
          onPress={handleAddToCart}
          style={styles.bottomButton}
          labelStyle={styles.bottomButtonLabel}
        >
          Cart
        </Button>
        <Button
          mode="contained"
          icon="lightning-bolt"
          onPress={handleBuyNow}
          style={[styles.bottomButton, styles.buyButton]}
          labelStyle={styles.bottomButtonLabel}
          buttonColor={theme.colors.primary}
          textColor="#fff"
        >
          Buy Now
        </Button>
      </View>
    </View>
  );
}

const htmlTagStyles = {
  ul: {
    paddingLeft: 8,
    marginTop: 0,
  },
  li: {
    fontSize: 14,
    lineHeight: 22,
    color: "#444",
    marginBottom: 4,
  },
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    flex: 1,
  },
  notFound: {
    flex: 1,
  },
  notFoundContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  productImage: {
    width: SCREEN_WIDTH,
    height: SCREEN_WIDTH,
    backgroundColor: "#f0f0f0",
  },
  infoSection: {
    padding: 16,
    gap: 8,
  },
  price: {
    fontSize: 22,
    fontWeight: "700",
  },
  title: {
    fontSize: 16,
    fontWeight: "500",
    lineHeight: 22,
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 4,
  },
  chip: {
    height: 28,
  },
  statsRow: {
    flexDirection: "row",
    gap: 20,
    marginTop: 4,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  statText: {
    fontSize: 13,
    color: "#666",
  },
  voucherSection: {
    marginHorizontal: 16,
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: "#fff8f6",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ffe0d9",
  },
  voucherRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  voucherText: {
    flex: 1,
    fontSize: 14,
    color: "#333",
  },
  descriptionSection: {
    padding: 16,
    gap: 8,
  },
  descriptionTitle: {
    fontSize: 15,
    fontWeight: "700",
  },
  descriptionText: {
    fontSize: 14,
    lineHeight: 20,
    color: "#444",
  },
  bottomBar: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingTop: 12,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    backgroundColor: "#fff",
  },
  bottomButton: {
    flex: 1,
    borderRadius: 8,
  },
  buyButton: {
    flex: 2,
  },
  bottomButtonLabel: {
    fontSize: 14,
    fontWeight: "700",
  },
});
