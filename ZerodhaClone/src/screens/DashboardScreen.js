import React from "react";
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform,
} from "react-native";
import { useResponsive } from "../utils/responsive";
import colors from "../constants/colors";
import MarketOverview from "../components/MarketOverview";

export default function DashboardScreen() {
  // live — correct after rotation
  const { isMobile, isTablet, rv } = useResponsive();

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[
        styles.scroll,
        { paddingBottom: Platform.OS === "ios" ? 40 : 24 },
      ]}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={[styles.title, { fontSize: rv({ mobile: 18, tablet: 20, desktop: 22 }) }]}>
        Hi, User 👋
      </Text>

      {/* ── Margin card ─────────────────────────────────── */}
      <View style={styles.card}>
        {isMobile ? (
          // Mobile: vertical stack
          <View>
            <MarginBlock label="Equity" />
            <View style={styles.hDivider} />
            <MarginBlock label="Commodity" />
          </View>
        ) : (
          // Tablet / Desktop: side-by-side
          <View style={styles.rowDesktop}>
            <MarginBlock label="Equity" desktop />
            <View style={styles.vDivider} />
            {/* Middle info column — tablet puts it here, not duplicated */}
            <View style={styles.infoCol}>
              <Text style={styles.infoText}>Margins used  ₹0</Text>
              <Text style={styles.infoText}>Opening balance  ₹0</Text>
              <Text style={styles.link}>View statement →</Text>
            </View>
            {/* Spacer scales with available width */}
            <View style={{ flex: 1, maxWidth: isTablet ? 40 : 120 }} />
            <MarginBlock label="Commodity" desktop />
          </View>
        )}
      </View>

      {/* ── Action buttons ──────────────────────────────── */}
      <View style={[styles.actionRow, isMobile && styles.actionRowMobile]}>
        {["Add funds", "Withdraw", "History"].map((label, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.actionBtn, isMobile && { flex: 1 }]}
            activeOpacity={0.8}
          >
            <Text style={styles.actionText}>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <MarketOverview />
    </ScrollView>
  );
}

// ── Reusable margin block ────────────────────────────────────────────────────
function MarginBlock({ label, desktop }) {
  return (
    <View style={desktop && { flexShrink: 1 }}>
      <Text style={styles.segLabel}>{label}</Text>
      <Text style={styles.amount}>₹0</Text>
      <Text style={styles.subLabel}>Margin available</Text>
      {!desktop && (
        <View style={{ marginTop: 12, gap: 6 }}>
          <Text style={styles.infoText}>Margins used  ₹0</Text>
          <Text style={styles.infoText}>Opening balance  ₹0</Text>
          <Text style={styles.link}>View statement →</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingTop: 4 },

  title: {
    fontWeight: "600",
    color: colors.text,
    marginBottom: 16,
  },

  card: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 20,
  },

  // Desktop layout
  rowDesktop: {
    flexDirection: "row",
    alignItems: "center",
  },
  vDivider: {
    width: 1,
    height: 110,
    backgroundColor: colors.border,
    marginHorizontal: 28,
  },
  infoCol: {
    gap: 10,
    flexShrink: 1,
  },

  // Mobile layout
  hDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 16,
  },

  segLabel: {
    fontSize: 12,
    color: colors.lightText,
    textTransform: "uppercase",
    letterSpacing: 0.6,
    marginBottom: 8,
  },
  amount: {
    fontSize: 48,
    fontWeight: "300",
    color: colors.text,
    lineHeight: 56,
  },
  subLabel: {
    fontSize: 13,
    color: colors.lightText,
    marginTop: 4,
  },

  infoText: {
    fontSize: 13,
    color: colors.lightText,
  },
  link: {
    fontSize: 13,
    color: colors.blue,
    fontWeight: "500",
  },

  // Action buttons
  actionRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
    flexWrap: "wrap",
  },
  actionRowMobile: {
    // full-width equal buttons on mobile
  },
  actionBtn: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: "center",
    minWidth: 100,
  },
  actionText: {
    fontSize: 13,
    color: colors.text,
    fontWeight: "500",
  },
});