import { Chip } from "@materiakit/react-native";
import { StyleSheet, Text } from "react-native";
import { monospaceFont } from "@/const/typography";

export const VersionChip = () => (
  <Chip.Assist style={styles.versionChip}>
    <Text style={styles.version}>v0.1.1</Text>
  </Chip.Assist>
);

const styles = StyleSheet.create({
  versionChip: {
    pointerEvents: "none",
  },
  version: {
    fontFamily: monospaceFont,
  },
});
