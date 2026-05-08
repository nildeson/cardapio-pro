import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Home() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>🍽️ PDV Restaurante</Text>
        <Text style={styles.subtitle}>Gestão inteligente em tempo real</Text>
      </View>

      {/* RESUMO */}
      <View style={styles.summaryRow}>
        <View style={styles.card}>
          <Text style={styles.value}>R$ 1.250</Text>
          <Text style={styles.label}>Faturamento hoje</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.value}>18</Text>
          <Text style={styles.label}>Pedidos</Text>
        </View>
      </View>

      <View style={styles.summaryRow}>
        <View style={styles.card}>
          <Text style={styles.value}>12</Text>
          <Text style={styles.label}>Finalizados</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.value}>R$ 69</Text>
          <Text style={styles.label}>Ticket médio</Text>
        </View>
      </View>

      {/* AÇÕES */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>⚡ Ações rápidas</Text>

        <View style={styles.grid}>

          <Pressable style={styles.btnDark}>
            <MaterialIcons name="point-of-sale" size={26} color="#fff" />
            <Text style={styles.btnText}>PDV</Text>
          </Pressable>

          <Pressable
            style={styles.btnOrange}
            onPress={() => router.push("/(tabs)/cardapio")}
          >
            <MaterialIcons name="restaurant-menu" size={26} color="#fff" />
            <Text style={styles.btnText}>Cardápio</Text>
          </Pressable>

          <Pressable style={styles.btnBlue}>
            <MaterialIcons name="receipt-long" size={26} color="#fff" />
            <Text style={styles.btnText}>Pedidos</Text>
          </Pressable>

          <Pressable style={styles.btnGreen}>
            <MaterialIcons name="print" size={26} color="#fff" />
            <Text style={styles.btnText}>Impressão</Text>
          </Pressable>

        </View>
      </View>

      {/* PEDIDOS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📡 Pedidos ao vivo</Text>

        <View style={styles.orderCard}>
          <Text style={styles.orderTitle}>Pedido #102</Text>
          <Text style={styles.orderText}>🍔 X-Burguer + Batata</Text>
          <Text style={styles.statusPending}>⏳ Pendente</Text>
        </View>

        <View style={styles.orderCard}>
          <Text style={styles.orderTitle}>Pedido #101</Text>
          <Text style={styles.orderText}>🍕 Pizza Calabresa</Text>
          <Text style={styles.statusCooking}>🔥 Em preparo</Text>
        </View>

      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#f5f7fb",
    padding: 16
  },

  header: {
    marginTop: 30,
    marginBottom: 20
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#111"
  },

  subtitle: {
    color: "#666",
    marginTop: 4
  },

  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between"
  },

  card: {
    flex: 1,
    backgroundColor: "#fff",
    margin: 6,
    padding: 16,
    borderRadius: 16,
    elevation: 3
  },

  value: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111"
  },

  label: {
    color: "#777",
    fontSize: 12,
    marginTop: 4
  },

  section: {
    marginTop: 20
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between"
  },

  btnDark: {
    width: "48%",
    backgroundColor: "#111",
    padding: 14,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 10
  },

  btnOrange: {
    width: "48%",
    backgroundColor: "#ff6b00",
    padding: 14,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 10
  },

  btnBlue: {
    width: "48%",
    backgroundColor: "#1e88e5",
    padding: 14,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 10
  },

  btnGreen: {
    width: "48%",
    backgroundColor: "#43a047",
    padding: 14,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 10
  },

  btnText: {
    color: "#fff",
    marginTop: 6,
    fontWeight: "bold"
  },

  orderCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    elevation: 2
  },

  orderTitle: {
    fontWeight: "bold",
    fontSize: 15
  },

  orderText: {
    color: "#444",
    marginTop: 4
  },

  statusPending: {
    color: "#f39c12",
    marginTop: 6,
    fontWeight: "bold"
  },

  statusCooking: {
    color: "#e74c3c",
    marginTop: 6,
    fontWeight: "bold"
  }

});