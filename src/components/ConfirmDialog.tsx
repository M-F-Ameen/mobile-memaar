import React from "react";
import { Modal, View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useTheme } from "@/context/ThemeContext";
import { useLayoutDefaults } from "@/utils/layoutDefaults";

interface Props {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({
  visible,
  title,
  message,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
}: Props) {
  const { colors } = useTheme();
  const { rowDirection, textAlign, writingDirection } = useLayoutDefaults();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      testID="confirm-dialog"
    >
      <View style={styles.overlay}>
        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <Text
            style={[styles.title, { color: colors.foreground, textAlign, writingDirection }]}
          >
            {title}
          </Text>
          <Text
            style={[
              styles.message,
              { color: colors.mutedForeground, textAlign, writingDirection },
            ]}
          >
            {message}
          </Text>
          <View style={[styles.actions, { flexDirection: rowDirection }]}>
            <TouchableOpacity
              testID="cancel-button"
              onPress={onCancel}
              style={[styles.btn, { backgroundColor: colors.muted }]}
            >
              <Text style={{ color: colors.foreground, fontWeight: "600" }}>
                {cancelLabel}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              testID="confirm-button"
              onPress={onConfirm}
              style={[styles.btn, { backgroundColor: colors.primary }]}
            >
              <Text
                style={{ color: colors.primaryForeground, fontWeight: "600" }}
              >
                {confirmLabel}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  card: { borderRadius: 24, padding: 24, width: "100%", maxWidth: 340 },
  title: { fontSize: 18, fontWeight: "700", marginBottom: 8 },
  message: { fontSize: 14, marginBottom: 20 },
  actions: { flexDirection: "row", gap: 12 },
  btn: { flex: 1, paddingVertical: 14, borderRadius: 16, alignItems: "center" },
});



