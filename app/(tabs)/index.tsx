import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const metals = ["Gold", "Silver", "Platinum", "Palladium"];

export default function HomeScreen() {
  const router = useRouter();

  const [prices, setPrices] = useState<{ [key: string]: number | null }>({});
  const [loading, setLoading] = useState<{ [key: string]: boolean }>({});
  const [error, setError] = useState<{ [key: string]: string | null }>({});

  useEffect(() => {
    refreshAll();
  }, []);

  const refreshAll = () => {
    metals.forEach((metal) => fetchMetalPrice(metal));
  };

  const fetchMetalPrice = async (metal: string) => {
    setLoading((prev) => ({ ...prev, [metal]: true }));
    setError((prev) => ({ ...prev, [metal]: null }));

    try {
      // Simulated API delay
      await new Promise((resolve) =>
        setTimeout(resolve, 1500 + Math.random() * 2000),
      );

      // Simulated occasional API failure
      if (Math.random() < 0.15) {
        throw new Error("Failed to fetch price");
      }

      const randomPrice = Math.floor(Math.random() * 10000) + 50000;

      setPrices((prev) => ({ ...prev, [metal]: randomPrice }));
    } catch {
      setError((prev) => ({
        ...prev,
        [metal]: "Something went wrong",
      }));
    } finally {
      setLoading((prev) => ({ ...prev, [metal]: false }));
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Metal Price Tracker</Text>

      <TouchableOpacity style={styles.refreshButton} onPress={refreshAll}>
        <Text style={styles.refreshText}>Refresh All</Text>
      </TouchableOpacity>

      {metals.map((metal) => (
        <TouchableOpacity
          key={metal}
          style={styles.card}
          onPress={() => {
            if (prices[metal] != null) {
              router.push({
                pathname: "/details",
                params: {
                  metal: metal,
                  price: prices[metal],
                },
              });
            } else {
              fetchMetalPrice(metal);
            }
          }}
        >
          <Text style={styles.metalName}>{metal}</Text>

          {loading[metal] ? (
            <ActivityIndicator size="small" />
          ) : error[metal] ? (
            <Text style={styles.error}>{error[metal]}</Text>
          ) : (
            <Text style={styles.price}>₹ {prices[metal] ?? "Tap to load"}</Text>
          )}
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  refreshButton: {
    backgroundColor: "#007bff",
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
    alignItems: "center",
  },
  refreshText: {
    color: "#fff",
    fontWeight: "600",
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  metalName: {
    fontSize: 18,
    fontWeight: "600",
  },
  price: {
    fontSize: 16,
    marginTop: 5,
    color: "green",
    fontWeight: "600",
  },
  error: {
    fontSize: 14,
    marginTop: 5,
    color: "red",
  },
});
