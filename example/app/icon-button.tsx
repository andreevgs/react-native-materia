import React from "react";
import { IconButton, AppBar } from "@materiakit/react-native";
import { useRouter } from "expo-router";
import { ScreenWrapper } from "../components/ScreenWrapper";
import { ComponentDemo } from "../components/ComponentDemo";
import Svg, { Path } from "react-native-svg";
import { MateriaIconProps } from "@materiakit/react-native/types";

const CustomIcon = ({ color, size, style, ...props }: MateriaIconProps) => {
  return (
    <Svg
      width={size}
      height={size}
      fill={color}
      style={style}
      viewBox="0 0 24 24"
      {...props}
    >
      <Path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
    </Svg>
  );
};

const IconButtonDemo = () => {
  const router = useRouter();

  return (
    <ScreenWrapper>
      <AppBar
        headline="Icon Button"
        leading={<IconButton icon="arrow-back-rounded" onPress={() => router.back()} />}
      />
      <ComponentDemo>
        <IconButton icon="check-rounded" mode="standard" onPress={() => { }} />
        <IconButton icon="check-rounded" mode="filled" onPress={() => { }} />
        <IconButton icon="check-rounded" mode="tonal" onPress={() => { }} />
        <IconButton icon={CustomIcon} mode="outlined" onPress={() => { }} />
      </ComponentDemo>
    </ScreenWrapper>
  );
};

export default IconButtonDemo;

