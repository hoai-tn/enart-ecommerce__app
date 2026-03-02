import React, { useCallback, useEffect } from "react";
import { ActivityIndicator, FlatList, StyleSheet, View } from "react-native";
import { Text, useTheme } from "react-native-paper";

import BannerSlider from "@/components/home/banner-slider";
import CategoryList from "@/components/home/category-list";
import ProductCard from "@/components/home/product-list";
import { useProductStore } from "@/store/products";
import type { ApiProduct } from "@/services/api/types/product.types";

function ListHeader() {
  return (
    <>
      <BannerSlider />
      <CategoryList />
      <Text style={styles.sectionTitle} variant="titleMedium">
        Products
      </Text>
    </>
  );
}

export default function HomeScreen() {
  const theme = useTheme();
  const products = useProductStore((s) => s.products);
  const isLoading = useProductStore((s) => s.isLoading);
  const currentPage = useProductStore((s) => s.currentPage);
  const totalPages = useProductStore((s) => s.totalPages);
  const fetchProducts = useProductStore((s) => s.fetchProducts);
  const loadMoreProducts = useProductStore((s) => s.loadMoreProducts);
  const refreshProducts = useProductStore((s) => s.refreshProducts);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleLoadMore = useCallback(() => {
    if (!isLoading && currentPage < totalPages) {
      loadMoreProducts();
    }
  }, [isLoading, currentPage, totalPages, loadMoreProducts]);

  const renderItem = useCallback(
    ({ item, index }: { item: ApiProduct; index: number }) => {
      // 2-column grid: add left/right margin for edge items
      const isLeft = index % 2 === 0;
      return (
        <View style={[styles.itemWrapper, isLeft ? styles.itemLeft : styles.itemRight]}>
          <ProductCard product={item} />
        </View>
      );
    },
    []
  );

  const renderFooter = useCallback(() => {
    if (!isLoading) return null;
    return (
      <View style={styles.footer}>
        <ActivityIndicator size="small" color={theme.colors.primary} />
      </View>
    );
  }, [isLoading, theme.colors.primary]);

  return (
    <FlatList
      style={styles.container}
      data={products}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      numColumns={2}
      ListHeaderComponent={ListHeader}
      ListFooterComponent={renderFooter}
      ListEmptyComponent={
        !isLoading ? (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No products found</Text>
          </View>
        ) : null
      }
      onEndReached={handleLoadMore}
      onEndReachedThreshold={0.5}
      columnWrapperStyle={styles.row}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  sectionTitle: {
    fontWeight: "700",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  row: {
    paddingHorizontal: 8,
  },
  itemWrapper: {
    flex: 1,
  },
  itemLeft: {
    paddingRight: 2,
  },
  itemRight: {
    paddingLeft: 2,
  },
  footer: {
    paddingVertical: 20,
    alignItems: "center",
  },
  empty: {
    paddingVertical: 40,
    alignItems: "center",
  },
  emptyText: {
    color: "#888",
    fontSize: 14,
  },
});
