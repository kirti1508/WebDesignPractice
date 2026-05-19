import React, { useState } from "react";
import {
  View, Text, StyleSheet, TouchableOpacity,
  ScrollView, Modal, SafeAreaView, Platform,
} from "react-native";

import colors        from "../constants/colors";
import { useResponsive } from "../utils/responsive";
import ProfileDropdown   from "./ProfileDropdown";

export default function TopBar({ activeTab, setActiveTab, onMenuPress }) {
  const [showProfile,    setShowProfile]    = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  // ── live dimensions — updates on rotation / resize ──
  const { isMobile, isSmallPhone, rv } = useResponsive();

  const tabs = ["Dashboard", "Orders", "Holdings", "Positions", "Bids", "Funds"];

  const handleTabPress = (tab) => {
    setActiveTab(tab);
    setShowMobileMenu(false);
  };

  
  const BAR_HEIGHT = Platform.select({ android: 56, ios: 52, default: 58 });

  return (
    <View style={[styles.container, { height: BAR_HEIGHT }]}>

      
      <View style={styles.left}>
        {isMobile && (
          <TouchableOpacity
            style={styles.hamburger}
            onPress={onMenuPress}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <View style={styles.bar} />
            <View style={styles.bar} />
            <View style={styles.bar} />
          </TouchableOpacity>
        )}

        <View style={styles.logoBox}>
          <Text style={styles.logoArrow}>◀</Text>
        </View>

        
        {!isMobile && (
          <>
            <View style={styles.market}>
              <Text style={styles.marketTitle} numberOfLines={1}>NIFTY 50</Text>
              <Text style={styles.marketValue} numberOfLines={1}>
                23,717{"  "}
                <Text style={[styles.marketChange, { color: colors.green }]}>▲ 0.42%</Text>
              </Text>
            </View>
            <View style={styles.market}>
              <Text style={styles.marketTitle} numberOfLines={1}>SENSEX</Text>
              <Text style={styles.marketValue} numberOfLines={1}>
                75,479{"  "}
                <Text style={[styles.marketChange, { color: colors.green }]}>▲ 0.38%</Text>
              </Text>
            </View>
          </>
        )}
      </View>

      
      <View style={styles.center}>
        {!isMobile ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabRow}
          >
            {tabs.map((tab) => (
              <TouchableOpacity
                key={tab}
                style={styles.tabBtn}
                onPress={() => setActiveTab(tab)}
                activeOpacity={0.75}
              >
                <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                  {tab}
                </Text>
                {/* active underline — sits on the bottom border of the bar */}
                {activeTab === tab && <View style={styles.activeLine} />}
              </TouchableOpacity>
            ))}
          </ScrollView>
        ) : (
          <TouchableOpacity
            style={styles.pillBtn}
            onPress={() => setShowMobileMenu(true)}
            activeOpacity={0.8}
          >
            <Text style={styles.pillText} numberOfLines={1}>{activeTab}</Text>
            <Text style={styles.pillCaret}>▾</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* ── RIGHT: avatar + user ID ── */}
      <View style={styles.right}>
        <View style={styles.profileWrapper}>
          <TouchableOpacity
            style={styles.profileRow}
            onPress={() => setShowProfile(!showProfile)}
            activeOpacity={0.8}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarText}>U</Text>
            </View>
            {!isMobile && (
              <Text style={styles.userId} numberOfLines={1}>EET902</Text>
            )}
          </TouchableOpacity>

          {showProfile && (
            <ProfileDropdown onClose={() => setShowProfile(false)} />
          )}
        </View>
      </View>

      {/* ── Mobile: bottom-sheet tab picker ── */}
      <Modal
        visible={showMobileMenu}
        transparent
        animationType="slide"
        onRequestClose={() => setShowMobileMenu(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowMobileMenu(false)}
        >
          <SafeAreaView style={styles.modalSheet} edges={["bottom"]}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalLabel}>Go to</Text>
            {tabs.map((tab) => (
              <TouchableOpacity
                key={tab}
                style={[styles.modalRow, activeTab === tab && styles.modalRowActive]}
                onPress={() => handleTabPress(tab)}
                activeOpacity={0.7}
              >
                <Text style={[styles.modalTabText, activeTab === tab && styles.modalTabTextActive]}>
                  {tab}
                </Text>
                {activeTab === tab && <Text style={styles.modalCheck}>✓</Text>}
              </TouchableOpacity>
            ))}
          </SafeAreaView>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderColor: colors.border,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    zIndex: 999,
    elevation: 999,
    overflow: "visible",
  },

  // ── LEFT ────────────────────────────────────────────────
  left: {
    flexDirection: "row",
    alignItems: "center",
    flexShrink: 0,
    flexGrow: 0,
  },

  hamburger: {
    marginRight: 10,
    justifyContent: "center",
    paddingVertical: 4,
  },
  bar: {
    width: 20,
    height: 2,
    backgroundColor: colors.text,
    borderRadius: 1,
    marginVertical: 2.5,
  },

  logoBox: { marginRight: 16 },
  logoArrow: {
    color: colors.primary,
    fontSize: 18,
    fontWeight: "700",
  },

  market: { marginRight: 18 },
  marketTitle: {
    fontSize: 10,
    color: colors.lightText,
    fontWeight: "600",
    letterSpacing: 0.4,
    textTransform: "uppercase",
  },
  marketValue: {
    fontSize: 12,
    color: colors.text,
    fontWeight: "700",
    marginTop: 1,
  },
  marketChange: {
    fontSize: 11,
    fontWeight: "500",
  },

  // ── CENTER ───────────────────────────────────────────────
  center: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 8,
    overflow: "hidden",
  },

  tabRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  tabBtn: {
    marginRight: 22,
    paddingVertical: 4,
    position: "relative",
    alignItems: "center",
  },

  tabText: {
    fontSize: 13,
    color: colors.text,
  },
  tabTextActive: {
    color: colors.primary,
    fontWeight: "600",
  },

  activeLine: {
    position: "absolute",
    bottom: -17,        
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: colors.primary,
    borderRadius: 1,
  },

  // Mobile pill
  pillBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
  },
  pillText: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.text,
    maxWidth: 120,
  },
  pillCaret: {
    fontSize: 11,
    color: colors.lightText,
    marginLeft: 4,
  },

  // ── RIGHT ────────────────────────────────────────────────
  right: {
    flexShrink: 0,
    flexGrow: 0,
  },

  profileWrapper: {
    position: "relative",
    zIndex: 9999,
    elevation: 9999,
  },

  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  avatarCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#ffe5de",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.primary,
  },

  userId: {
    fontSize: 13,
    color: colors.text,
    fontWeight: "500",
  },

  // ── Mobile bottom sheet ──────────────────────────────────
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.42)",
    justifyContent: "flex-end",
  },
  modalSheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  modalHandle: {
    width: 36,
    height: 4,
    backgroundColor: "#e0e0e0",
    borderRadius: 2,
    alignSelf: "center",
    marginVertical: 14,
  },
  modalLabel: {
    fontSize: 12,
    color: colors.lightText,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  modalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderColor: "#f5f5f5",
  },
  modalRowActive: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
    backgroundColor: "#fff8f6",
  },
  modalTabText: {
    fontSize: 16,
    color: colors.text,
  },
  modalTabTextActive: {
    color: colors.primary,
    fontWeight: "600",
  },
  modalCheck: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: "700",
  },
});