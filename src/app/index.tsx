import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
} from "react-native";

type Film = {
  id: string;
  ad: string;
  izlenildi: boolean;
  sevimli: boolean;
};

export default function Index() {
  const [filmler, setFilmler] = useState<Film[]>([]);
  const [filmAdi, setFilmAdi] = useState("");

  // Film əlavə etmək
  const filmElaveEt = () => {
    const ad = filmAdi.trim();

    if (ad === "") return;

    const tekrarVar = filmler.some(
      (f) => f.ad.toLowerCase() === ad.toLowerCase()
    );

    if (tekrarVar) return;

    const yeniFilm: Film = {
      id: Date.now().toString(),
      ad: ad,
      izlenildi: false,
      sevimli: false,
    };

    setFilmler([...filmler, yeniFilm]);
    setFilmAdi("");
  };

  // İzlənildi vəziyyətini dəyişmək
  const izlenildiDegis = (id: string) => {
    setFilmler(
      filmler.map((f) =>
        f.id === id ? { ...f, izlenildi: !f.izlenildi } : f
      )
    );
  };

  // Sevimli vəziyyətini dəyişmək
  const sevimliDegis = (id: string) => {
    setFilmler(
      filmler.map((f) =>
        f.id === id ? { ...f, sevimli: !f.sevimli } : f
      )
    );
  };

  // Film silmək
  const filmSil = (id: string) => {
    setFilmler(filmler.filter((f) => f.id !== id));
  };

  // İzlənilən filmlərin sayı
  const izlenilenSay = filmler.filter(
    (f) => f.izlenildi
  ).length;

  return (
    <View style={styles.container}>
      <Text style={styles.basliq}>
        Film Siyahım ({filmler.length})
      </Text>

      <Text style={styles.saygac}>
        İzlənildi: {izlenilenSay} / {filmler.length}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Film adını yaz..."
        placeholderTextColor="#888"
        value={filmAdi}
        onChangeText={setFilmAdi}
      />

      <Pressable
        style={styles.elaveButton}
        onPress={filmElaveEt}
      >
        <Text style={styles.buttonText}>Əlavə et</Text>
      </Pressable>

      <FlatList
        data={filmler}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.bosMesaj}>
            Hələ film yoxdur
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.filmItem}>
            <Pressable
              style={styles.filmAdi}
              onPress={() => izlenildiDegis(item.id)}
            >
              <Text
                style={[
                  styles.filmText,
                  item.izlenildi && styles.izlenildi,
                ]}
              >
                {item.ad} {item.izlenildi ? "✓" : ""}
              </Text>
            </Pressable>

            <Pressable
              onPress={() => sevimliDegis(item.id)}
            >
              <Text style={styles.ulduz}>
                {item.sevimli ? "⭐" : "☆"}
              </Text>
            </Pressable>

            <Pressable
              style={styles.silButton}
              onPress={() => filmSil(item.id)}
            >
              <Text style={styles.buttonText}>Sil</Text>
            </Pressable>
          </View>
        )}
      />

      {filmler.length > 0 && (
        <Pressable
          style={styles.hamisiSil}
          onPress={() => setFilmler([])}
        >
          <Text style={styles.buttonText}>Hamısını sil</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    padding: 20,
    paddingTop: 60,
  },
  basliq: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 8,
  },
  saygac: {
    fontSize: 16,
    color: "#555",
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginBottom: 12,
  },
  elaveButton: {
    backgroundColor: "#2563EB",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  bosMesaj: {
    textAlign: "center",
    color: "#888",
    fontSize: 16,
    marginTop: 30,
  },
  filmItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
    gap: 12,
  },
  filmAdi: {
    flex: 1,
  },
  filmText: {
    fontSize: 17,
    color: "#222",
  },
  izlenildi: {
    textDecorationLine: "line-through",
    color: "#888",
  },
  ulduz: {
    fontSize: 23,
  },
  silButton: {
    backgroundColor: "#DC2626",
    paddingVertical: 8,
    paddingHorizontal: 13,
    borderRadius: 7,
  },
  hamisiSil: {
    backgroundColor: "#991B1B",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 12,
    marginBottom: 15,
  },
});