import React, { useState } from "react";
import {
  View, Text, StyleSheet, TextInput,
  TouchableOpacity, ScrollView,
} from "react-native";
import { useResponsive } from "../utils/responsive";
import colors from "../constants/colors";

const STOCKS = [
  { name: "HDFCBANK",  value: "775.65",  change: "0.79%", positive: true  },
  { name: "INFY",      value: "1121.80", change: "2.45%", positive: true  },
  { name: "TCS",       value: "2283.20", change: "1.66%", positive: true  },
  { name: "ONGC",      value: "301.85",  change: "0.32%", positive: true  },
  { name: "GOLDBEES",  value: "129.55",  change: "1.69%", positive: false },
  { name: "RELIANCE",  value: "2894.10", change: "0.54%", positive: true  },
  { name: "ICICIBANK", value: "1082.30", change: "0.21%", positive: false },
  { name: "WIPRO",     value: "463.75",  change: "1.12%", positive: true  },
];

export default function Sidebar({ visible, onClose }) {
  const [query, setQuery] = useState("");
  const { isMobile, isSmallTablet, isDesktop } = useResponsive();

  const filtered = STOCKS.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase())
  );

  
  if (isMobile && !visible) return null;

  // ── Width: computed in render so rotation always gives correct value ────────
  const sidebarWidth = isMobile
    ? "85%"
    : isSmallTablet
    ? 220
    : isDesktop
    ? 300
    : 260;

 
  const positionStyle = isMobile
    ? {
        position: "absolute",
        top: 0,
        left: 0,
        bottom: 0,               
        zIndex: 9000,
        elevation: 9000,
        shadowColor: "#000",
        shadowOpacity: 0.18,
        shadowRadius: 16,
        shadowOffset: { width: 4, height: 0 },
      }
    : {
        position: "relative",
        alignSelf: "stretch",    
      };

  return (
    <View style={[styles.container, { width: sidebarWidth }, positionStyle]}>

      {/* Close button — mobile drawer only */}
      {isMobile && (
        <TouchableOpacity style={styles.closeRow} onPress={onClose} activeOpacity={0.7}>
          <Text style={styles.closeBtn}>✕  Close</Text>
        </TouchableOpacity>
      )}

      {/* Search box */}
      <TextInput
        placeholder="Search eg: infy bse, nifty fut"
        placeholderTextColor="#bbb"
        style={styles.search}
        value={query}
        onChangeText={setQuery}
        clearButtonMode="while-editing"
        returnKeyType="search"
      />

      {/* Section label */}
      <Text style={styles.sectionLabel}>WATCHLIST ({filtered.length})</Text>

      {/* Stock list */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {filtered.map((item, i) => (
          <TouchableOpacity key={i} style={styles.stockRow} activeOpacity={0.65}>
            {/* Left: name + exchange */}
            <View style={styles.leftCol}>
              <Text style={styles.stockName} numberOfLines={1}>{item.name}</Text>
              <Text style={styles.exchange}>NSE</Text>
            </View>

            {/* Right: price + change badge */}
            <View style={styles.rightCol}>
              <Text style={styles.stockValue}>{item.value}</Text>
              <View style={[
                styles.changePill,
                { backgroundColor: item.positive ? "#edf7ee" : "#fdeaea" },
              ]}>
                <Text style={[
                  styles.changeText,
                  { color: item.positive ? colors.green : colors.red },
                ]}>
                  {item.positive ? "▲" : "▼"} {item.change}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    borderRightWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    paddingTop: 12,
    
  },

  closeRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginBottom: 10,
  },
  closeBtn: {
    fontSize: 13,
    color: colors.lightText,
    paddingVertical: 4,
    paddingHorizontal: 6,
  },

  search: {
    height: 40,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    paddingHorizontal: 12,
    fontSize: 13,
    color: colors.text,
    backgroundColor: "#fafafa",
    marginBottom: 12,
  },

  sectionLabel: {
    fontSize: 11,
    color: colors.lightText,
    letterSpacing: 0.6,
    marginBottom: 8,
  },

  stockRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderColor: "#f5f5f5",
  },

  leftCol: {
    flex: 1,
    marginRight: 8,
  },
  stockName: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.text,
  },
  exchange: {
    fontSize: 11,
    color: colors.lightText,
    marginTop: 2,
  },

  rightCol: {
    alignItems: "flex-end",
    gap: 4,
    flexShrink: 0,
  },
  stockValue: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.text,
  },
  changePill: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  changeText: {
    fontSize: 11,
    fontWeight: "500",
  },
});