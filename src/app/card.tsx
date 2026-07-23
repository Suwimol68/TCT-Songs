import { Link } from "expo-router";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

export default function Card({ song }) {
  return (
    <View style={styles.card}>

      {/* Album Cover */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: song.cover_url }}
          style={styles.image}
        />

        <View style={styles.badge}>
          <Ionicons
            name="musical-notes"
            size={12}
            color="#fff"
          />
          <Text style={styles.badgeText}>Music</Text>
        </View>
      </View>

      {/* Information */}
      <View style={styles.info}>

        <Text numberOfLines={1} style={styles.track}>
          {song.track}
        </Text>

        <View style={styles.artistRow}>
          <MaterialIcons
            name="person"
            size={16}
            color="#8A6A4B"
          />

          <Text numberOfLines={1} style={styles.artist}>
            {song.artist}
          </Text>
        </View>

        <Link
          asChild
          href={{
            pathname: "/preview",
            params: {
              artist: song.artist,
              track: song.track,
              cover_url: song.cover_url,
              preview_url: song.preview_url,
            },
          }}
        >
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.button}
          >
            <Ionicons
              name="play-circle"
              size={20}
              color="#fff"
            />

            <Text style={styles.buttonText}>
              Preview
            </Text>
          </TouchableOpacity>
        </Link>

      </View>
    </View>
  );
}

const COLORS = {
  primary: "#4FA98E",
  background: "#F6E6AF",
  card: "#FFFDF7",
  text: "#4A382A",
  brown: "#7B6248",
};

const styles = StyleSheet.create({

  card: {
    flexDirection: "row",
    backgroundColor: COLORS.card,

    marginHorizontal: 18,
    marginVertical: 10,

    padding: 15,

    borderRadius: 22,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.12,
    shadowRadius: 10,

    elevation: 8,
  },

  imageContainer: {
    position: "relative",
  },

  image: {
    width: 95,
    height: 95,
    borderRadius: 18,
  },

  badge: {
    position: "absolute",

    bottom: -5,
    right: -5,

    flexDirection: "row",

    backgroundColor: "#4FA98E",

    borderRadius: 20,

    paddingHorizontal: 8,
    paddingVertical: 4,

    alignItems: "center",
  },

  badgeText: {
    color: "#fff",
    fontSize: 10,
    marginLeft: 4,
    fontWeight: "bold",
  },

  info: {
    flex: 1,
    marginLeft: 18,
    justifyContent: "center",
  },

  track: {
    fontSize: 19,
    fontWeight: "bold",
    color: COLORS.text,
  },

  artistRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },

  artist: {
    marginLeft: 5,
    fontSize: 15,
    color: COLORS.brown,
    flex: 1,
  },

  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",

    marginTop: 18,

    backgroundColor: COLORS.primary,

    paddingVertical: 10,
    paddingHorizontal: 18,

    borderRadius: 14,

    alignSelf: "flex-start",

    shadowColor: "#4FA98E",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.35,
    shadowRadius: 8,

    elevation: 5,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    marginLeft: 8,
    fontSize: 15,
  },

});