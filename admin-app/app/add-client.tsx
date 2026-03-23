import React, { useState } from "react";
import { View, Text, StyleSheet, SafeAreaView, TextInput, Pressable, Alert } from "react-native";
import colors from "../src/theme/colors";

export default function AddClient() {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [emergencyContact, setEmergencyContact] = useState("");

    const handleSave = () => {
        if (!name || !phone || !address || !emergencyContact) {
            Alert.alert("Error", "Please fill in all fields");
            return;
        }    
        // Save the client data to the database 
        Alert.alert(`Client ${name} added successfully!`);

        // Clear the form
        setName("");
        setPhone("");
        setAddress("");
        setEmergencyContact("");
    }

    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Add New Client</Text>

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
          placeholder="Address / Township"
          placeholderTextColor="#777"
          style={styles.input}
          value={address}
          onChangeText={setAddress}
        />

        <TextInput
          placeholder="Emergency Contact"
          placeholderTextColor="#777"
          style={styles.input}
          value={emergencyContact}
          onChangeText={setEmergencyContact}
        />

        <Pressable style={({ pressed}) => [styles.button, pressed && buttonPressed]} onPress={handleSave}>
          <Text style={styles.buttonText}>Add Client</Text>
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