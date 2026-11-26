/********************************************************************************
              ResultMedia.js — 주차별 실습 결과물 (사진 / 동영상)
******************************************************************************* */
import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { useVideoPlayer, VideoView } from "expo-video";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { COLORS, RADIUS } from "../theme";

// 사진: 원본 비율 그대로, 너무 길면 높이 제한
const ResultImage = ({ source }) => {
  const { width = 9, height = 16 } = Image.resolveAssetSource(source) ?? {};
  return (
    <View style={styles.frame}>
      <Image
        source={source}
        style={[styles.image, { aspectRatio: width / height }]}
        resizeMode="contain"
      />
    </View>
  );
};

// 동영상: 화면에 들어오면 준비만 하고, 재생은 사용자가 누를 때
const ResultVideo = ({ source }) => {
  const player = useVideoPlayer(source, (p) => {
    p.loop = false;
  });
  return (
    <View style={[styles.frame, { backgroundColor: "#000" }]}>
      <VideoView
        style={styles.video}
        player={player}
        nativeControls
        contentFit="contain"
        fullscreenOptions={{ enable: true }}
      />
    </View>
  );
};

// 아직 파일을 안 넣었을 때 보여줄 자리
const Placeholder = ({ type, fileName }) => (
  <View style={styles.placeholder}>
    <FontAwesome5 name={type === "video" ? "video" : "image"} size={26} color={COLORS.muted} />
    <Text style={styles.placeholderTitle}>
      {type === "video" ? "실습 동영상 준비 중" : "실습 사진 준비 중"}
    </Text>
    {fileName ? <Text style={styles.placeholderFile}>assets/weeks/{fileName}</Text> : null}
  </View>
);

/**
 * media = { type: "image" | "video", source: require(...) | null, file: "week2.png" }
 * image는 source에 배열을 넣으면 여러 장을 차례로 보여줌
 */
export default function ResultMedia({ media }) {
  if (!media) return null;
  const { type, source, file } = media;

  if (!source || (Array.isArray(source) && source.length === 0)) {
    return <Placeholder type={type} fileName={file} />;
  }
  if (type === "video") return <ResultVideo source={source} />;

  const list = Array.isArray(source) ? source : [source];
  return (
    <View style={{ gap: 12 }}>
      {list.map((src, i) => (
        <ResultImage key={i} source={src} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    borderRadius: RADIUS.md,
    overflow: "hidden",
    backgroundColor: COLORS.bg,
    alignItems: "center",
  },
  image: { width: "100%", maxHeight: 520 },
  video: { width: "100%", aspectRatio: 9 / 16, maxHeight: 520 },
  placeholder: {
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 36,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: COLORS.border,
    backgroundColor: COLORS.bg,
  },
  placeholderTitle: { fontSize: 14, fontWeight: "600", color: COLORS.sub },
  placeholderFile: { fontSize: 11, color: COLORS.muted },
});
