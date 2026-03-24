import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  Switch,
  Pressable,
  TextInput,
} from "react-native";

import { collection, getDocs, updateDoc, doc } from "firebase/firestore";
import { db } from "../src/services/firebase";
import colors from "../src/theme/colors";

export default function ManageUsers() {
  const [clients, setClients] = useState<any[]>([]);
  const [officers, setOfficers] = useState<any[]>([]);
  const [admins, setAdmins] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState("clients");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const clientsSnapshot = await getDocs(collection(db, "clients"));
      const officersSnapshot = await getDocs(collection(db, "officers"));
      const adminsSnapshot = await getDocs(collection(db, "admins"));

      setClients(
        clientsSnapshot.docs.map((docItem) => ({
          id: docItem.id,
          ...docItem.data(),
        })),
      );

      setOfficers(
        officersSnapshot.docs.map((docItem) => ({
          id: docItem.id,
          ...docItem.data(),
        })),
      );

      setAdmins(
        adminsSnapshot.docs.map((docItem) => ({
          id: docItem.id,
          ...docItem.data(),
        })),
      );
    } catch (error) {
      console.log(error);
    }
  };

  const toggleStatus = async (
    collectionName: string,
    id: string,
    currentStatus: string,
  ) => {
    const newStatus = currentStatus === "active" ? "inactive" : "active";

    await updateDoc(doc(db, collectionName, id), {
      status: newStatus,
    });

    fetchUsers();
  };

  const renderUser = (item: any, collectionName: string) => (
    <View style={styles.card}>
      <View>
        <Text style={styles.name}>{item.name}</Text>
        <Text>{item.phone}</Text>
        {item.zone && <Text>Zone: {item.zone}</Text>}
        <Text>Status: {item.status || "active"}</Text>
      </View>

      <Switch
        value={item.status !== "inactive"}
        onValueChange={() =>
          toggleStatus(collectionName, item.id, item.status || "active")
        }
        trackColor={{
          false: "#999",
          true: colors.secondary,
        }}
      />
    </View>
  );

  const getCurrentData = () => {
    if (activeTab === "clients") return clients;
    if (activeTab === "officers") return officers;
    return admins;
  };

  const getCollectionName = () => {
    if (activeTab === "clients") return "clients";
    if (activeTab === "officers") return "officers";
    return "admins";
  };

  const filteredData = getCurrentData().filter((item) => {
    const query = search.toLowerCase();

    return (
      item.name?.toLowerCase().includes(query) ||
      item.phone?.toLowerCase().includes(query) ||
      item.zone?.toLowerCase().includes(query)
    );
  });

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Manage Users</Text>

      <View style={styles.tabs}>
        <Pressable
          style={[
            styles.tabButton,
            activeTab === "clients" && styles.activeTab,
          ]}
          onPress={() => setActiveTab("clients")}
        >
          <Text style={styles.tabText}>Clients</Text>
        </Pressable>

        <Pressable
          style={[
            styles.tabButton,
            activeTab === "officers" && styles.activeTab,
          ]}
          onPress={() => setActiveTab("officers")}
        >
          <Text style={styles.tabText}>Officers</Text>
        </Pressable>

        <Pressable
          style={[styles.tabButton, activeTab === "admins" && styles.activeTab]}
          onPress={() => setActiveTab("admins")}
        >
          <Text style={styles.tabText}>Admins</Text>
        </Pressable>
      </View>

      <TextInput
        placeholder="Search by name, phone or zone..."
        placeholderTextColor="#666"
        value={search}
        onChangeText={setSearch}
        style={styles.searchInput}
      />

      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => renderUser(item, getCollectionName())}
      />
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
    marginBottom: 20,
  },

  tabs: {
    flexDirection: "row",
    marginBottom: 15,
    justifyContent: "space-between",
  },

  tabButton: {
    flex: 1,
    backgroundColor: "#ffffff33",
    padding: 12,
    marginHorizontal: 4,
    borderRadius: 12,
    alignItems: "center",
  },

  activeTab: {
    backgroundColor: colors.secondary,
  },

  tabText: {
    color: colors.white,
    fontWeight: "bold",
  },

  searchInput: {
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: 14,
    marginBottom: 15,
    fontSize: 15,
  },

  card: {
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: 15,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  name: {
    fontSize: 16,
    fontWeight: "bold",
  },
});
