import { useState } from "react";
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  FlatList,
  Switch,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Card from "./card";

export default function Index() {
  const [data, setData] = useState([]);
  const [count, setCount] = useState(0);
  const [entity, setEntity] = useState(false);
  const [term, setTerm] = useState("");

  const getData = () => {
    if (term.trim() === "") return;

    const type = entity ? "musicVideo" : "musicTrack";

    fetch(
      `https://itunes.apple.com/search?term=${encodeURIComponent(
        term
      )}&entity=${type}&limit=10`
    )
      .then((res) => res.json())
      .then((json) => {
        setData(json.results);
        setCount(json.resultCount);
      })
      .catch((err) => console.log(err));
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.logo}>
          <Ionicons name="musical-notes" size={34} color="#fff" />
        </View>

        <Text style={styles.title}>Music Diary</Text>
        <Text style={styles.subtitle}>
          Discover your favorite songs
        </Text>
      </View>

      {/* SEARCH */}
      <View style={styles.searchCard}>
        <Text style={styles.label}>Search Song</Text>

        <View style={styles.inputBox}>
          <Ionicons
            name="search"
            size={22}
            color="#888"
            style={{ marginHorizontal: 10 }}
          />

          <TextInput
            value={term}
            onChangeText={setTerm}
            placeholder="Type song or artist..."
            placeholderTextColor="#999"
            style={styles.input}
          />
        </View>

        <View style={styles.switchRow}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Ionicons
              name={entity ? "videocam" : "musical-note"}
              size={20}
              color="#6A4D37"
            />

            <Text style={styles.mode}>
              {entity ? " Video" : " Audio"}
            </Text>
          </View>

          <Switch
            value={entity}
            onValueChange={setEntity}
            trackColor={{
              false: "#CCCCCC",
              true: "#4FA98E",
            }}
            thumbColor="#FFFFFF"
          />
        </View>

        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.button}
          onPress={getData}
        >
          <Ionicons
            name="search"
            size={20}
            color="white"
          />

          <Text style={styles.buttonText}>
            Search
          </Text>
        </TouchableOpacity>
      </View>

      {/* RESULT */}
      <Text style={styles.result}>
        Results ({count})
      </Text>

      <FlatList
        data={data}
        keyExtractor={(item, index) =>
          item.trackId?.toString() ?? index.toString()
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 40,
        }}
        renderItem={({ item }) => (
          <Card
            song={{
              id: item.trackId,
              artist: item.artistName,
              track: item.trackName,
              cover_url: item.artworkUrl100,
              preview_url: item.previewUrl,
            }}
          />
        )}
      />
    </SafeAreaView>
  );
}

const COLORS = {
  primary: "#4FA98E",
  background: "#F6E6AF",
  card: "#FFF8E7",
  brown: "#6A4D37",
  text: "#4A382A",
  white: "#FFFFFF",
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  header: {
    backgroundColor: COLORS.primary,
    paddingTop: 25,
    paddingBottom: 35,
    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,
    alignItems: "center",
    elevation: 10,
  },

  logo: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "rgba(255,255,255,0.18)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  title: {
    fontSize: 30,
    color: "#fff",
    fontWeight: "bold",
  },

  subtitle: {
    color: "#F3F3F3",
    marginTop: 5,
    fontSize: 15,
  },

  searchCard: {
    margin: 18,
    padding: 18,
    borderRadius: 22,
    backgroundColor: COLORS.card,
    elevation: 6,
  },

  label: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 12,
  },

  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },

  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 12,
    color: COLORS.text,
  },

  switchRow: {
    marginTop: 18,
    marginBottom: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  mode: {
    fontSize: 16,
    color: COLORS.brown,
    fontWeight: "bold",
  },

  button: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 18,
    elevation: 5,
  },

  buttonText: {
    marginLeft: 8,
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  result: {
    marginHorizontal: 20,
    marginBottom: 10,
    fontSize: 18,
    color: COLORS.brown,
    fontWeight: "bold",
  },
});