import React from "react";
import {
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
  type ImageSourcePropType,
} from "react-native";

interface UserAvatarProps {
  size?: number;
  onPress?: () => void;
  testID?: string;
  source?: ImageSourcePropType;
}

const DEFAULT_USER_IMAGE = require("../../assets/user-image.jpg");

export default function UserAvatar({
  size = 32,
  onPress,
  testID,
  source = DEFAULT_USER_IMAGE,
}: UserAvatarProps) {
  const avatar = (
    <Image
      source={source}
      style={[
        styles.image,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
        },
      ]}
    />
  );

  if (!onPress) return <View testID={testID}>{avatar}</View>;

  return (
    <TouchableOpacity onPress={onPress} testID={testID}>
      {avatar}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  image: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
});
