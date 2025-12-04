import { FontAwesome5 } from "@expo/vector-icons";
import { onValue, ref, remove } from "firebase/database";
import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { auth, database } from "../../config/firebase";

export default function SavedScreen() {
  const [items, setItems] = useState<any[]>([]);
  const userId = auth.currentUser?.uid;

  /* ================= LOAD DATA ================= */
  useEffect(() => {
    if (!userId) return;

    const savedRef = ref(database, `saved/${userId}`);
    const unsubscribe = onValue(savedRef, (snapshot) => {
      const data = snapshot.val() || {};

      const arr = Object.entries(data).map(([key, value]: any) => ({
        id: key,
        ...value,
      }));

      setItems(arr);
    });

    return () => unsubscribe();
  }, [userId]);

  /* ================= DELETE ================= */
  const onDelete = (id: string) => {
    Alert.alert(
      "Hapus Favorit",
      "Yakin ingin menghapus destinasi ini?",
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Hapus",
          style: "destructive",
          onPress: async () => {
            try {
              await remove(ref(database, `saved/${userId}/${id}`));
            } catch (error: any) {
              Alert.alert("Error", error.message || "Gagal menghapus data");
            }
          },
        },
      ]
    );
  };

  /* ================= UI IF NOT LOGIN ================= */
  if (!userId) {
    return (
      <View style={styles.center}>
        <FontAwesome5 name="lock" size={42} color="#999" />
        <Text style={styles.emptyTitle}>Silakan login</Text>
        <Text style={styles.emptyDesc}>
          Anda perlu login untuk melihat tempat yang disimpan.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 60 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.leftIconBox}>
              <FontAwesome5 name="bookmark" size={18} color="#1C4E80" />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{item.name}</Text>
              <Text style={styles.desc}>{item.shortDesc}</Text>
            </View>

            {/* DELETE BUTTON */}
            <TouchableOpacity
              style={styles.deleteBtn}
              onPress={() => onDelete(item.id)}
            >
              <FontAwesome5 name="trash-alt" size={16} color="#fff" />
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={() => (
          <View style={styles.center}>
            <FontAwesome5 name="heart-broken" size={50} color="#ccc" />
            <Text style={styles.emptyTitle}>Belum ada favorit</Text>
            <Text style={styles.emptyDesc}>
              Simpan destinasi dari peta untuk melihatnya di sini.
            </Text>
          </View>
        )}
      />
    </View>
  );
}

/* =====================  STYLES  ===================== */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F3F6",
    paddingHorizontal: 16,
    paddingTop: 20,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderRadius: 18,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },

  leftIconBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#E9EEF5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  title: {
    fontSize: 17,
    fontWeight: "700",
    color: "#1C4E80",
  },

  desc: {
    fontSize: 13,
    color: "#666",
    marginTop: 2,
  },

  deleteBtn: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: "#E53935",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 14,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 12,
    color: "#444",
  },

  emptyDesc: {
    fontSize: 14,
    textAlign: "center",
    marginTop: 6,
    color: "#777",
    lineHeight: 20,
  },
});
