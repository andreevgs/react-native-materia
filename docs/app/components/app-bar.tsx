import React, { useState } from "react";
import Head from "expo-router/head";
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  View,
  StyleSheet,
} from "react-native";
import { AppBar, IconButton } from "react-native-materia";
import { PageContent } from "@/components/Page/PageContent";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { Figure } from "@/components/Figure";
import appBarContent from "@/content/app-bar.md";
import { DeviceFrameTop } from "@/components/DeviceFrameTop";
import { ScrollView } from "react-native-gesture-handler";

const AppBarPage = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    setIsScrolled(offsetY > 0);
  };

  return (
    <PageContent>
      <Head>
        <title>React Native Materia - AppBar</title>
      </Head>
      <MarkdownRenderer
        content={appBarContent}
        slots={{
          DEMO_MAIN: (
            <Figure contentContainerStyle={styles.figure}>
              <DeviceFrameTop>
                <AppBar
                  style={{
                    minHeight: 96,
                    paddingTop: 32,
                  }}
                  headline="App Bar"
                  leading={
                    <IconButton icon="arrow-back-rounded" onPress={() => {}} />
                  }
                />
              </DeviceFrameTop>
            </Figure>
          ),
          DEMO_LEADING: (
            <Figure contentContainerStyle={styles.figure}>
              <DeviceFrameTop>
                <AppBar
                  style={{
                    minHeight: 96,
                    paddingTop: 32,
                  }}
                  headline="App Bar"
                  leading={
                    <IconButton icon="menu-rounded" onPress={() => {}} />
                  }
                />
              </DeviceFrameTop>
            </Figure>
          ),
          DEMO_SUBTITLE: (
            <Figure contentContainerStyle={styles.figure}>
              <DeviceFrameTop>
                <AppBar
                  style={{
                    minHeight: 96,
                    paddingTop: 32,
                  }}
                  headline="App Bar"
                  subtitle="With Subtitle"
                  leading={
                    <IconButton icon="arrow-back-rounded" onPress={() => {}} />
                  }
                />
              </DeviceFrameTop>
            </Figure>
          ),
          DEMO_TRAILING: (
            <Figure contentContainerStyle={styles.figure}>
              <DeviceFrameTop>
                <AppBar
                  style={{
                    minHeight: 96,
                    paddingTop: 32,
                  }}
                  headline="App Bar"
                  subtitle="With Subtitle"
                  leading={
                    <IconButton icon="arrow-back-rounded" onPress={() => {}} />
                  }
                  trailing={
                    <>
                      <IconButton icon="check-rounded" onPress={() => {}} />
                      <IconButton icon="close-rounded" onPress={() => {}} />
                    </>
                  }
                />
              </DeviceFrameTop>
            </Figure>
          ),
          DEMO_SCROLLED: (
            <Figure contentContainerStyle={styles.figure}>
              <DeviceFrameTop>
                <AppBar
                  style={{
                    minHeight: 96,
                    paddingTop: 32,
                  }}
                  isScrolled={isScrolled}
                  headline="App Bar"
                  subtitle="With Subtitle"
                  leading={
                    <IconButton icon="arrow-back-rounded" onPress={() => {}} />
                  }
                  trailing={
                    <>
                      <IconButton icon="check-rounded" onPress={() => {}} />
                      <IconButton icon="close-rounded" onPress={() => {}} />
                    </>
                  }
                />
                <ScrollView
                  style={{ flex: 1 }}
                  onScroll={handleScroll}
                  scrollEventThrottle={16}
                >
                  <View style={{ height: 320 }} />
                </ScrollView>
              </DeviceFrameTop>
            </Figure>
          ),
        }}
      />
    </PageContent>
  );
};

const styles = StyleSheet.create({
  figure: {
    paddingBottom: 0,
  },
});

export default AppBarPage;
