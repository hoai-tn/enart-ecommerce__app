import React from "react";

import EnartAppbar from "@/components/layouts/enart-appbar";
import EnartButtonNav from "@/components/layouts/enart-button-nav";
import { View } from "react-native";

export default function TabLayout() {
  return (
    <View style={{ flex: 1 }}>
      <EnartAppbar />
      <EnartButtonNav />
    </View>
  );
}
