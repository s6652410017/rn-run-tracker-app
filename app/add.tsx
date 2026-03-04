import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Add() {
  const [location, setLocation] = useState("");
  const [distance, setDistance] = useState("");
  const [timeOfDay, setTimeOfDay] = useState("เช้า");
  const [image, setImage] = useState(null);
  const [base64Image, setBase64Image] = useState(null);

  const handleTakePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();

    if (status !== "granted") {
      Alert.alert("ต้องอนุญาตให้เข้าถึงกล้องก่อน");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.5,
      base64: true,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
      setBase64Image(result.assets[0].base64 ?? null);
    }
  };

  const handleSave = () => {
    console.log({
      location,
      distance,
      timeOfDay,
      image,
      base64Image,
    });

    Alert.alert("บันทึกข้อมูลเรียบร้อย");
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
        {/* สถานที่วิ่ง */}
        <Text style={styles.titleShow}>สถานที่วิ่ง</Text>
        <TextInput
          placeholder="เช่น สวนลุมพินี"
          style={styles.inputValue}
          value={location}
          onChangeText={setLocation}
        />

        {/* ระยะทาง */}
        <Text style={styles.titleShow}>ระยะทาง (กิโลเมตร)</Text>
        <TextInput
          placeholder="เช่น 5.2"
          style={styles.inputValue}
          keyboardType="numeric"
          value={distance}
          onChangeText={setDistance}
        />

        {/* ช่วงเวลา */}
        <Text style={styles.titleShow}>ช่วงเวลา</Text>
        <View style={{ flexDirection: "row", marginBottom: 20 }}>
          <TouchableOpacity
            onPress={() => setTimeOfDay("เช้า")}
            style={[
              styles.todBtn,
              {
                backgroundColor: timeOfDay === "เช้า" ? "#ff0000" : "#b6b6b6",
              },
            ]}
          >
            <Text style={styles.todText}>เช้า</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setTimeOfDay("เย็น")}
            style={[
              styles.todBtn,
              {
                backgroundColor: timeOfDay === "เย็น" ? "#da1818" : "#b6b6b6",
              },
            ]}
          >
            <Text style={styles.todText}>เย็น</Text>
          </TouchableOpacity>
        </View>

        {/* รูปภาพ */}
        <Text style={styles.titleShow}>รูปภาพสถานที่</Text>

        <TouchableOpacity style={styles.takePhotoBtn} onPress={handleTakePhoto}>
          {image ? (
            <Image
              source={{ uri: image }}
              style={{ width: "100%", height: 200 }}
            />
          ) : (
            <View style={{ alignItems: "center" }}>
              <Ionicons name="camera-outline" size={30} color="#b6b6b6" />
              <Text
                style={{
                  fontFamily: "Kanit_400Regular",
                  color: "#b6b6b6",
                  marginTop: 8,
                }}
              >
                กดเพื่อถ่ายภาพ
              </Text>
            </View>
          )}
        </TouchableOpacity>

        {/* ปุ่มบันทึก */}
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveText}>บันทึกข้อมูล</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  todBtn: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    marginRight: 10,
  },
  todText: {
    fontFamily: "Kanit_400Regular",
    color: "#ffffff",
  },
  saveBtn: {
    padding: 15,
    backgroundColor: "#ff0000",
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  saveText: {
    fontFamily: "Kanit_700Regular",
    color: "#ffffff",
  },
  takePhotoBtn: {
    width: "100%",
    height: 200,
    backgroundColor: "#f2f2f2",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    marginBottom: 20,
  },
  inputValue: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 20,
    fontFamily: "Kanit_400Regular",
    backgroundColor: "#EFEFEF",
  },
  titleShow: {
    fontFamily: "Kanit_700Regular",
    marginBottom: 10,
  },
});
