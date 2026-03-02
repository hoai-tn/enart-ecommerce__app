import React, { useState } from "react";
import { View } from "react-native";
import { Appbar, Searchbar } from "react-native-paper";

export default function EnartAppbar() {
  const [searchQuery, setSearchQuery] = useState("");
  return (
    <Appbar.Header>
      <View
        style={{
          flex: 1,
          flexDirection: "row",
          alignItems: "center",
          gap: 8,
          padding: 8,
        }}
      >
        <Searchbar
          placeholder="Search"
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={{
            flex: 1,
          }}
        />
      </View>
      <Appbar.Action icon="cart" onPress={() => {}} />
    </Appbar.Header>
  );
}
