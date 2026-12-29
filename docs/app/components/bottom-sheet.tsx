import React, { useMemo, useState } from "react";
import { StyleSheet, useWindowDimensions, View } from "react-native";
import Head from "expo-router/head";
import {
  BottomSheet,
  Button,
  ModalBottomSheet,
  useMateriaTokens,
} from "@materiakit/react-native";
import type { Tokens } from "@materiakit/react-native/types";
import { PageContent } from "@/components/Page/PageContent";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { Figure } from "@/components/Figure";
import { RowWrap } from "@/components/RowWrap";
import { DeviceFrameBottom } from "@/components/DeviceFrameBottom";
import bottomSheetContent from "@/content/bottom-sheet.md";

const SMALL_SCREEN_MAX_WIDTH = 1172;
const SCREEN_SHEET_MARGIN = 56;

const BottomSheetPage = () => {
  const tokens = useMateriaTokens();
  const { width: windowWidth } = useWindowDimensions();
  const styles = useMemo(() => createStyles(tokens), [tokens]);

  const [mainModalVisible, setMainModalVisible] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);

  const isSmallScreen = windowWidth <= SMALL_SCREEN_MAX_WIDTH;

  return (
    <PageContent>
      <Head>
        <title>React Native Materia - BottomSheet</title>
      </Head>
      <MarkdownRenderer
        content={bottomSheetContent}
        slots={{
          DEMO_MAIN: (
            <Figure contentContainerStyle={styles.figure}>
              <RowWrap style={styles.deviceRow}>
                <DeviceFrameBottom style={styles.frame}>
                  <BottomSheet style={styles.compactSheet}>
                    <View style={styles.emptySheet} />
                  </BottomSheet>
                </DeviceFrameBottom>

                {!isSmallScreen && (
                  <DeviceFrameBottom style={styles.frame}>
                    <View style={styles.frameContent}>
                      <Button
                        mode="filled"
                        onPress={() => setMainModalVisible(true)}
                      >
                        Open
                      </Button>
                    </View>

                    <ModalBottomSheet
                      visible={mainModalVisible}
                      style={styles.compactSheet}
                      onDismiss={() => setMainModalVisible(false)}
                    >
                      <View style={styles.emptySheet} />
                    </ModalBottomSheet>
                  </DeviceFrameBottom>
                )}
              </RowWrap>
            </Figure>
          ),
          DEMO_MAIN_SMALL_SECONDARY: isSmallScreen ? (
            <Figure contentContainerStyle={styles.figure}>
              <DeviceFrameBottom style={styles.frame}>
                <View style={styles.frameContent}>
                  <Button
                    mode="filled"
                    onPress={() => setMainModalVisible(true)}
                  >
                    Open
                  </Button>
                </View>

                <ModalBottomSheet
                  visible={mainModalVisible}
                  style={styles.compactSheet}
                  onDismiss={() => setMainModalVisible(false)}
                >
                  <View style={styles.emptySheet} />
                </ModalBottomSheet>
              </DeviceFrameBottom>
            </Figure>
          ) : null,
          DEMO_STANDARD: (
            <Figure contentContainerStyle={styles.figure}>
              <DeviceFrameBottom style={styles.frame}>
                <BottomSheet style={styles.compactSheet}>
                  <View style={styles.emptySheet} />
                </BottomSheet>
              </DeviceFrameBottom>
            </Figure>
          ),
          DEMO_MODAL: (
            <Figure contentContainerStyle={styles.figure}>
              <DeviceFrameBottom style={styles.frame}>
                <View style={styles.frameContent}>
                  <Button mode="filled" onPress={() => setModalVisible(true)}>
                    Open
                  </Button>
                </View>

                <ModalBottomSheet
                  visible={modalVisible}
                  style={styles.compactSheet}
                  onDismiss={() => setModalVisible(false)}
                >
                  <View style={styles.emptySheet} />
                </ModalBottomSheet>
              </DeviceFrameBottom>
            </Figure>
          ),
          DEMO_DRAG_HANDLE: (
            <Figure contentContainerStyle={styles.figure}>
              <DeviceFrameBottom style={styles.frame}>
                <BottomSheet showDragHandle={false} style={styles.compactSheet}>
                  <View style={styles.emptySheet} />
                </BottomSheet>
              </DeviceFrameBottom>
            </Figure>
          ),
          DEMO_NON_DISMISSIBLE: (
            <Figure contentContainerStyle={styles.figure}>
              <DeviceFrameBottom style={styles.frame}>
                <ModalBottomSheet visible style={styles.compactSheet}>
                  <View style={styles.emptySheet} />
                </ModalBottomSheet>
              </DeviceFrameBottom>
            </Figure>
          ),
        }}
      />
    </PageContent>
  );
};

const createStyles = (tokens: Tokens) =>
  StyleSheet.create({
    figure: {
      paddingTop: 0,
    },
    deviceRow: {
      gap: tokens.spacing.xl,
    },
    frame: {
      height: 320,
    },
    frameContent: {
      flex: 1,
      paddingTop: tokens.spacing.xxl,
      alignItems: "center",
    },
    compactSheet: {
      width: "auto",
      alignSelf: "stretch",
      marginHorizontal: -SCREEN_SHEET_MARGIN,
    },
    emptySheet: {
      height: 140,
    },
  });

export default BottomSheetPage;
