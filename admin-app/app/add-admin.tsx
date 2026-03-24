import React, { useState } from "react";
import { View, Text, StyleSheet, SafeAreaView, TextInput, Pressable, Alert } from "react-native";
import colors from "../src/theme/colors";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../src/services/firebase";

export default function AddAdmin() {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");

    const handleSave = async () => {
          try {
            await addDoc(collection(db, "admins"), {
              name,
              phone,
              password,
              createdAt: new Date(),
            });

            Alert.alert(`Successfully added ${name} to admins list`);

            setName("");
            setPhone("");
            setPassword("");
          } catch (error) {
            console.log(error);
            Alert.alert("Error", "Failed to save admin");
          }
    }

    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Add New Admin</Text>

        <View style={styles.separator} >
        <TextInput
          placeholder="Full Name"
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
          placeholder="Password"
          placeholderTextColor="#777"
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />

        <Pressable style={({ pressed}) => [styles.button, pressed && styles.buttonPressed]} onPress={handleSave}>
          <Text style={styles.buttonText}>Add Admin</Text>
        </Pressable>
        </View>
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
    marginTop: 15,
  },
  separator: {
    marginTop: 100,
    alignContent: "center",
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