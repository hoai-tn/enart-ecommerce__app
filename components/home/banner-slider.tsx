import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Pressable,
  StyleSheet,
  View,
  ViewToken,
} from "react-native";
import { Text, useTheme } from "react-native-paper";
import { Image } from "expo-image";

interface BannerItem {
  id: string;
  title: string;
  subtitle: string;
  backgroundColor: string;
  textColor: string;
  image: ReturnType<typeof require>;
}

const banners: BannerItem[] = [
  {
    id: "1",
    title: "iPhone 16 Pro",
    subtitle: "Built for Apple Intelligence. Starting at $999",
    backgroundColor: "#1a1a2e",
    textColor: "#ffffff",
    image: require("@/assets/images/banners/banner-iphone.png"),
  },
  {
    id: "2",
    title: "MacBook Air M4",
    subtitle: "Supercharged by M4. Starting at $1,099",
    backgroundColor: "#0f0f0f",
    textColor: "#ffffff",
    image: require("@/assets/images/banners/banner-macbook.png"),
  },
  {
    id: "3",
    title: "Shop Tech Deals",
    subtitle: "Up to 40% off on pre-loved devices",
    backgroundColor: "#fa5130",
    textColor: "#ffffff",
    image: require("@/assets/images/banners/banner-deals.png"),
  },
];

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const AUTO_SCROLL_INTERVAL = 4000;

export default function BannerSlider() {
  const theme = useTheme();
  const flatListRef = useRef<FlatList<BannerItem>>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const autoScrollTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index != null) {
        setActiveIndex(viewableItems[0].index);
      }
    }
  ).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  const scrollToIndex = useCallback((index: number) => {
    flatListRef.current?.scrollToIndex({ index, animated: true });
  }, []);

  useEffect(() => {
    autoScrollTimer.current = setInterval(() => {
      setActiveIndex((prev) => {
        const nextIndex = (prev + 1) % banners.length;
        scrollToIndex(nextIndex);
        return nextIndex;
      });
    }, AUTO_SCROLL_INTERVAL);

    return () => {
      if (autoScrollTimer.current) {
        clearInterval(autoScrollTimer.current);
      }
    };
  }, [scrollToIndex]);

  const renderItem = useCallback(
    ({ item }: { item: BannerItem }) => (
      <Pressable
        style={[styles.bannerContainer, { backgroundColor: item.backgroundColor }]}
        onPress={() => {}}
      >
        <Image
          source={item.image}
          style={styles.bannerImage}
          contentFit="cover"
        />
        <View style={styles.bannerOverlay}>
          <Text style={[styles.bannerTitle, { color: item.textColor }]}>
            {item.title}
          </Text>
          <Text style={[styles.bannerSubtitle, { color: item.textColor }]}>
            {item.subtitle}
          </Text>
        </View>
      </Pressable>
    ),
    []
  );

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={banners}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        getItemLayout={(_, index) => ({
          length: SCREEN_WIDTH,
          offset: SCREEN_WIDTH * index,
          index,
        })}
      />
      <View style={styles.pagination}>
        {banners.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              {
                backgroundColor:
                  index === activeIndex
                    ? theme.colors.primary
                    : "rgba(255,255,255,0.5)",
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
  },
  bannerContainer: {
    width: SCREEN_WIDTH,
    height: 180,
    justifyContent: "flex-end",
  },
  bannerImage: {
    ...StyleSheet.absoluteFillObject,
  },
  bannerOverlay: {
    padding: 20,
    paddingBottom: 28,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  bannerTitle: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 4,
  },
  bannerSubtitle: {
    fontSize: 14,
    fontWeight: "400",
    opacity: 0.9,
  },
  pagination: {
    position: "absolute",
    bottom: 10,
    flexDirection: "row",
    alignSelf: "center",
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
