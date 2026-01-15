import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, StatusBar } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { themes } from "../../global/themes";



interface ActionBarProps {
  title: string;
  showBack?: boolean;
  onBackPress?: () => void;
  rightIcon?: string;
  onRightPress?: () => void;
  backgroundColor?: string;
}

const ActionBar: React.FC<ActionBarProps> = ({
  title,
  showBack = false,
  onBackPress,
  rightIcon,
  onRightPress,
  backgroundColor = themes.colors.primary,
}) => {

  const insets = useSafeAreaInsets();
  const actionBarHeight = 56;

  return (
    <View style={{ backgroundColor }}>
      {/* Status bar com a mesma cor da ActionBar */}
      <StatusBar backgroundColor={backgroundColor} barStyle="light-content" />

      {/* ActionBar com padding da safe area */}
      <View
        style={[
          styles.container,
          { paddingTop: insets.top, backgroundColor, minHeight: insets.top + actionBarHeight },
        ]}
      >
        {showBack ? (
          <TouchableOpacity onPress={onBackPress} style={styles.iconButton}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
        ) : (
          <View style={styles.spacer} />
        )}

        <Text style={styles.title}>{title}</Text>

        {rightIcon ? (
          <TouchableOpacity onPress={onRightPress} style={styles.iconButton}>
            <Ionicons name={'accessibility'} size={24} color="#fff" />
          </TouchableOpacity>
        ) : (
          <View style={styles.spacer} />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  
  container: {
    //minHeight: insets.top + actionBarHeight, // altura mínima do header
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
  },
  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  iconButton: {
    padding: 8,
  },
  spacer: {
    width: 32,
  },
});

export default ActionBar;
