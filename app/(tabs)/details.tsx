import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function DetailsScreen() {
  const { metal, price } = useLocalSearchParams();

  const currentPrice = Number(price);

  const previousClose = currentPrice - Math.floor(Math.random() * 1000);

  const previousOpen = previousClose - Math.floor(Math.random() * 500);

  const timestamp = new Date().toLocaleString();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{metal} Details</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Current Price:</Text>
        <Text style={styles.value}>₹ {currentPrice}</Text>

        <Text style={styles.label}>Previous Open:</Text>
        <Text style={styles.value}>₹ {previousOpen}</Text>

        <Text style={styles.label}>Previous Close:</Text>
        <Text style={styles.value}>₹ {previousClose}</Text>

        <Text style={styles.label}>Timestamp:</Text>
        <Text style={styles.value}>{timestamp}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    elevation: 4,
  },
  label: {
    fontSize: 16,
    marginTop: 10,
    color: "#555",
  },
  value: {
    fontSize: 18,
    fontWeight: "600",
  },
});
