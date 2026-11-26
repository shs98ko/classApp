import React, { useRef, useState } from "react";
import { View, Text, Pressable, StyleSheet, ScrollView } from "react-native";
import { useVideoPlayer, VideoView } from "expo-video";
import { WebView } from "react-native-webview";
import { useEvent } from "expo";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { COLORS, RADIUS, common } from "../theme";

// 👇 보여줄 동영상
//  - 유튜브 주소 → WebView(유튜브 플레이어)로 재생
//  - mp4 주소나 파일 → expo-video로 재생
//    파일 예) const VIDEO_SOURCE = require("../../assets/my-video.mp4");
const VIDEO_SOURCE = require("../../assets/9-11week.mp4"); // 파일은 반드시 require()

// 유튜브 주소에서 영상 ID 꺼내기 (아니면 null)
const getYouTubeId = (src) => {
  if (typeof src !== "string") return null;
  const m = src.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : null;
};

export default function VideoScreen({ navigation }) {
  const youtubeId = getYouTubeId(VIDEO_SOURCE);
  const webRef = useRef(null);
  const [ytPlaying, setYtPlaying] = useState(false);

  // expo-video 플레이어 (유튜브일 때는 사용 안 함)
  const player = useVideoPlayer(youtubeId ? null : VIDEO_SOURCE, (p) => {
    p.loop = true;
  });
  const { isPlaying: nativePlaying } = useEvent(player, "playingChange", {
    isPlaying: player.playing,
  });

  const isPlaying = youtubeId ? ytPlaying : nativePlaying;

  const play = () => {
    if (youtubeId) {
      webRef.current?.injectJavaScript(
        "document.querySelector('video')?.play(); true;",
      );
      setYtPlaying(true);
    } else player.play();
  };
  const pause = () => {
    if (youtubeId) {
      webRef.current?.injectJavaScript(
        "document.querySelector('video')?.pause(); true;",
      );
      setYtPlaying(false);
    } else player.pause();
  };

  return (
    <ScrollView style={common.screen} contentContainerStyle={common.scroll}>
      <View>
        <Text style={common.pageTitle}>미니 프로젝트 소개 영상</Text>
        <Text style={common.pageSub}>
          크로스 플랫폼 프로그래밍 미니 프로젝트
        </Text>
      </View>

      <View style={styles.videoCard}>
        {youtubeId ? (
          <WebView
            ref={webRef}
            style={styles.video}
            source={{
              uri: `https://www.youtube.com/embed/${youtubeId}?playsinline=1&rel=0`,
            }}
            allowsInlineMediaPlayback
            mediaPlaybackRequiresUserAction={false}
            allowsFullscreenVideo
          />
        ) : (
          <VideoView
            style={styles.video}
            player={player}
            nativeControls
            contentFit="contain"
            fullscreenOptions={{ enable: true }}
          />
        )}
      </View>

      {/* 재생 / 일시정지 */}
      <View style={styles.row}>
        <Pressable
          style={({ pressed }) => [
            styles.control,
            isPlaying && styles.controlOff,
            pressed && common.pressed,
          ]}
          onPress={play}
          disabled={isPlaying}
        >
          <FontAwesome5
            name="play"
            size={13}
            color={isPlaying ? COLORS.muted : COLORS.primary}
          />
          <Text
            style={[styles.controlText, isPlaying && { color: COLORS.muted }]}
          >
            재생
          </Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [
            styles.control,
            !isPlaying && styles.controlOff,
            pressed && common.pressed,
          ]}
          onPress={pause}
          disabled={!isPlaying}
        >
          <FontAwesome5
            name="pause"
            size={13}
            color={!isPlaying ? COLORS.muted : COLORS.primary}
          />
          <Text
            style={[styles.controlText, !isPlaying && { color: COLORS.muted }]}
          >
            일시정지
          </Text>
        </Pressable>
      </View>

      {/* 뒤로 */}
      <Pressable
        style={({ pressed }) => [common.button, pressed && common.pressed]}
        onPress={() => navigation.goBack()}
      >
        <FontAwesome5 name="arrow-left" size={13} color="#fff" />
        <Text style={common.buttonText}>뒤로</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  videoCard: {
    borderRadius: RADIUS.lg,
    overflow: "hidden",
    backgroundColor: "#000",
  },
  video: { width: "100%", aspectRatio: 16 / 9, backgroundColor: "#000" },
  row: { flexDirection: "row", gap: 10 },
  control: {
    flex: 1,
    height: 46,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primarySoft,
  },
  controlOff: { backgroundColor: COLORS.card },
  controlText: { fontSize: 14, fontWeight: "bold", color: COLORS.primary },
});
