import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
export default function Run() {
  return (
    <View style={styles.container}>
      <Text>Run</Text>

      <TouchableOpacity
        style={styles.floatingBtn}
        onPress={() => router.push("/add")}
      >
        <Ionicons name="add" size={30} color="#ffffff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  floatingBtn: {
    padding: 10,
    backgroundColor: "#ff0000",
    width: 50,
    height: 50,
    borderRadius: 80,
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    bottom: 60,
    right: 35,
    elevation: 3,
  },
  container: {
    flex: 1,
  },
});
