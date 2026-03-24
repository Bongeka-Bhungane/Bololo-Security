import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, SafeAreaView, Pressable } from "react-native";
import { router } from "expo-router";
import colors from "../src/theme/colors";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../src/services/firebase";

export default function AdminDashboard() {
  const [clientsCount, setClientsCount] = useState(0);
  const [officersCount, setOfficersCount] = useState(0);
  const [alertsCount, setAlertsCount] = useState(0);

  useEffect(() => {
    fetchDashboardCounts();
  }, []);

  const fetchDashboardCounts = async () => {
    try {
      const clientsSnapshot = await getDocs(collection(db, "clients"));
      setClientsCount(clientsSnapshot.size);

      const officersSnapshot = await getDocs(collection(db, "officers"));
      setOfficersCount(officersSnapshot.size);

      const alertsSnapshot = await getDocs(collection(db, "alerts"));
      setAlertsCount(alertsSnapshot.size);
    } catch (error) {
      console.log("Dashboard fetch error:", error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Admin Dashboard</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Clients</Text>
        <Text style={styles.cardValue}>{clientsCount}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Security Officers</Text>
        <Text style={styles.cardValue}>{officersCount}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Active Alerts</Text>
        <Text style={styles.cardValue}>{alertsCount}</Text>
      </View>

      <Pressable
        style={styles.button}
        onPress={() => router.push("/add-client")}
      >
        <Text style={styles.buttonText}>Add Client</Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={() => router.push("/add-officer")}
      >
        <Text style={styles.buttonText}>Add Security Officer</Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={() => router.push("/add-admin")}
      >
        <Text style={styles.buttonText}>Add Admin</Text>
      </Pressable>
      <Pressable
        style={styles.button}
        onPress={() => router.push("/manage-users")}
      >
        <Text style={styles.buttonText}>Users</Text>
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
    marginBottom: 25,
  },

  card: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: 20,
    marginBottom: 15,
  },

  cardTitle: {
    fontSize: 16,
    color: "#666",
  },

  cardValue: {
    fontSize: 28,
    fontWeight: "bold",
    color: colors.secondary,
    marginTop: 8,
  },

  button: {
    backgroundColor: colors.secondary,
    padding: 16,
    borderRadius: 15,
    marginTop: 15,
    alignItems: "center",
  },

  buttonText: {
    color: colors.white,
    fontWeight: "bold",
    fontSize: 16,
  },
});
