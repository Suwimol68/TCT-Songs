import { router, useLocalSearchParams } from "expo-router";
import { useVideoPlayer, VideoView } from "expo-video";
import { Ionicons } from "@expo/vector-icons";

import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  useWindowDimensions,
} from "react-native";

export default function Preview() {
  const { width } = useWindowDimensions();

  const { artist, track, cover_url, preview_url } =
    useLocalSearchParams();

  const player = useVideoPlayer(preview_url, (player) => {
    player.loop = true;
    player.play();
  });

  return (
    <SafeAreaView style={styles.container}>

      {/* Back Button */}

      <TouchableOpacity
        style={styles.backButton}
        activeOpacity={0.8}
        onPress={() => router.back()}
      >
        <Ionicons
          name="chevron-back"
          size={28}
          color="#fff"
        />
      </TouchableOpacity>

      <ScrollView
        showsVerticalScrollIndicator={false}
      >

        {/* Header */}

        <View style={styles.header}>
          <Ionicons
            name="musical-notes"
            size={38}
            color="#fff"
          />

          <Text style={styles.headerTitle}>
            Now Playing
          </Text>

          <Text style={styles.headerSub}>
            iTunes Preview
          </Text>
        </View>

        {/* Album */}

        <View style={styles.card}>

          <Image
            source={{ uri: cover_url }}
            style={styles.cover}
          />

          <Text style={styles.track}>
            {track}
          </Text>

          <Text style={styles.artist}>
            {artist}
          </Text>

        </View>

        {/* Video */}

        <View style={styles.videoCard}>

          <View style={styles.videoTitleRow}>

            <Ionicons
              name="play-circle"
              size={22}
              color="#4FA98E"
            />

            <Text style={styles.previewTitle}>
              Preview
            </Text>

          </View>

          <VideoView
            style={[
              styles.video,
              { width: width - 40 },
            ]}
            player={player}
            allowsFullscreen
            allowsPictureInPicture
          />

        </View>

      </ScrollView>

    </SafeAreaView>
  );
}

const COLORS = {
  primary: "#4FA98E",
  background: "#F6E6AF",
  card: "#FFFDF8",
  brown: "#6A4D37",
  text: "#4A382A",
};

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  backButton: {
    position: "absolute",

    top: 55,
    left: 20,

    width: 55,
    height: 55,

    borderRadius: 28,

    backgroundColor: "#4FA98E",

    justifyContent: "center",
    alignItems: "center",

    elevation: 12,

    shadowColor: "#4FA98E",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.35,
    shadowRadius: 10,

    zIndex: 999,
  },

  header: {
    backgroundColor: "#4FA98E",

    alignItems: "center",

    paddingTop: 60,
    paddingBottom: 35,

    borderBottomLeftRadius: 35,
    borderBottomRightRadius: 35,

    elevation: 8,
  },

  headerTitle: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 10,
  },

  headerSub: {
    color: "#F5F5F5",
    marginTop: 5,
    fontSize: 15,
  },

  card: {
    backgroundColor: COLORS.card,

    margin: 20,

    padding: 25,

    borderRadius: 25,

    alignItems: "center",

    elevation: 8,
  },

  cover: {
    width: 240,
    height: 240,

    borderRadius: 25,
  },

  track: {
    marginTop: 20,

    fontSize: 24,
    fontWeight: "bold",

    color: COLORS.text,

    textAlign: "center",
  },

  artist: {
    marginTop: 8,

    fontSize: 18,

    color: COLORS.brown,

    textAlign: "center",
  },

  videoCard: {
    backgroundColor: COLORS.card,

    marginHorizontal: 20,
    marginBottom: 30,

    padding: 18,

    borderRadius: 25,

    elevation: 8,
  },

  videoTitleRow: {
    flexDirection: "row",

    alignItems: "center",

    marginBottom: 15,
  },

  previewTitle: {
    fontSize: 18,
    fontWeight: "bold",

    marginLeft: 8,

    color: COLORS.brown,
  },

  video: {
    height: 230,

    borderRadius: 20,

    backgroundColor: "#000",
  },

});