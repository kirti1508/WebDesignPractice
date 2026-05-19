import React from "react";
import {
  View, Text, StyleSheet, Switch,
  TouchableOpacity, ScrollView, Modal, Platform,
} from "react-native";
import colors from "../constants/colors";
import { useResponsive } from "../utils/responsive";

const MENU_ITEMS = [
  { icon: "◎", label: "Console"            },
  { icon: "◉", label: "Coin"               },
  { icon: "⊛", label: "Support"            },
  { icon: "↗", label: "Invite friends"     },
  { icon: "⌘", label: "Keyboard shortcuts" },
  { icon: "ⓘ", label: "User manual"        },
  { icon: "⇥", label: "Logout", danger: true },
];

export default function ProfileDropdown({ onClose }) {
  const { isMobile } = useResponsive();

  // On mobile use a full Modal so the backdrop reliably covers the whole screen
  // on every Android variant. On tablet/desktop use absolute positioning.
  if (isMobile) {
    return (
      <Modal transparent animationType="fade" onRequestClose={onClose}>
        <TouchableOpacity style={styles.modalBackdrop} activeOpacity={1} onPress={onClose}>
          <View style={styles.mobileSheet} onStartShouldSetResponder={() => true}>
            <DropdownContent />
          </View>
        </TouchableOpacity>
      </Modal>
    );
  }

  return (
    <View style={styles.desktopContainer}>
      <DropdownContent />
    </View>
  );
}

function DropdownContent() {
  return (
    <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
      {/* Profile header */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>U</Text>
        </View>
        <View>
          <Text style={styles.name}>User</Text>
          <Text style={styles.email}>user123@gmail.com</Text>
          <Text style={styles.uid}>EET902</Text>
        </View>
      </View>

      {/* Toggles */}
      <View style={styles.switchRow}>
        <Text style={styles.itemText}>🔒  Privacy mode</Text>
        <Switch trackColor={{ false: "#ddd", true: colors.primary }} thumbColor="#fff" />
      </View>
      <View style={styles.switchRow}>
        <Text style={styles.itemText}>🌙  Theme (Light)</Text>
        <Switch trackColor={{ false: "#ddd", true: colors.primary }} thumbColor="#fff" />
      </View>

      <View style={styles.divider} />

      {/* Menu items */}
      {MENU_ITEMS.map((item, i) => (
        <TouchableOpacity key={i} style={styles.menuRow} activeOpacity={0.7}>
          <Text style={[styles.itemText, item.danger && styles.dangerText]}>
            {item.icon}  {item.label}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  // ── Desktop / tablet: absolute popover ─────────────────
  desktopContainer: {
    position: "absolute",
    top: 40,
    right: 0,
    width: 288,
    maxHeight: 500,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    zIndex: 99999,
    elevation: 99999,
    shadowColor: "#000",
    shadowOpacity: 0.10,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 4 },
    overflow: "hidden",
  },

  // ── Mobile: Modal with bottom-anchored sheet ────────────
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  mobileSheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    maxHeight: "80%",
    paddingBottom: Platform.OS === "ios" ? 30 : 16,
    overflow: "hidden",
  },

  // ── Shared content ──────────────────────────────────────
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 18,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#ffe5de",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.primary,
  },
  name: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.text,
    marginBottom: 2,
  },
  email: {
    fontSize: 12,
    color: colors.lightText,
  },
  uid: {
    fontSize: 11,
    color: colors.lightText,
    marginTop: 2,
  },

  switchRow: {
    height: 52,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },

  divider: {
    height: 1,
    backgroundColor: "#f5f5f5",
    marginVertical: 4,
  },

  menuRow: {
    height: 46,
    justifyContent: "center",
    paddingHorizontal: 18,
  },

  itemText: {
    fontSize: 14,
    color: colors.text,
  },
  dangerText: {
    color: colors.red,
  },
});