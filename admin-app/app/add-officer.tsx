import React, {useState} from "react";
import { Text, StyleSheet, SafeAreaView, TextInput, Pressable, Alert } from "react-native";
import colors from "../src/theme/colors";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../src/services/firebase";

export default function AddOfficer() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [zone, setZone] = useState("");
  const [shift, setShift] = useState("");

const handleSave = async () => {
  try {
    await addDoc(collection(db, "officers"), {
      name,
      phone,
      zone,
      shift,
      status: "available",
      createdAt: new Date(),
    });

    Alert.alert(`Successfully added ${name} to officers list`);

    setName("");
    setPhone("");
    setZone("");
    setShift("");
  } catch (error) {
    console.log(error);
    Alert.alert("Error", "Failed to save officer");
  }
};

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Add Security Officer</Text>

      <TextInput
        placeholder="Officer Full Name"
        placeholderTextColor="#777"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <TextInput
        placeholder="Phone Number"
        placeholderTextColor="#777"
        style={styles.input}
        value={phone}
        onChangeText={setPhone}
      />

      <TextInput
        placeholder="Patrol Zone"
        placeholderTextColor="#777"
        style={styles.input}
        value={zone}
        onChangeText={setZone}
      />

      <TextInput
        placeholder="Shift (Day / Night)"
        placeholderTextColor="#777"
        style={styles.input}
        value={shift}
        onChangeText={setShift}
      />

      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
        ]} 
        onPress={handleSave}
      >
        <Text style={styles.buttonText}>Add Officer</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: colors.white,
    marginBottom: 30,
  },

  input: {
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: 16,
    marginBottom: 15,
    fontSize: 16,
  },

  button: {
    backgroundColor: colors.secondary,
    padding: 16,
    borderRadius: 15,
    alignItems: "center",
    marginTop: 15,
  },

  buttonPressed: {
    opacity: 0.85,
  },

  buttonText: {
    color: colors.white,
    fontWeight: "bold",
    fontSize: 16,
  },
});