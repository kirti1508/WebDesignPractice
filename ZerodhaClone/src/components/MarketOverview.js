import React from "react";
import {
  View, Text, StyleSheet, ScrollView, useWindowDimensions,
} from "react-native";
import { LineChart } from "react-native-chart-kit";
import colors from "../constants/colors";
import { useResponsive } from "../utils/responsive";

const INDICES = [
  { name: "NIFTY 50",   value: "23,717.40", change: "+98.50 (0.42%)",   positive: true  },
  { name: "SENSEX",     value: "75,479.31", change: "+283.76 (0.38%)",  positive: true  },
  { name: "BANK NIFTY", value: "49,231.10", change: "-142.30 (0.29%)",  positive: false },
  { name: "NIFTY IT",   value: "36,844.55", change: "+510.20 (1.40%)",  positive: true  },
];

export default function MarketOverview() {
  
  const { width: winWidth } = useWindowDimensions();
  const { isMobile, isTablet, isSmallTablet, isDesktop, rv } = useResponsive();

  
  const sidebarW = isMobile ? 0 : isSmallTablet ? 220 : isTablet ? 260 : 300;
  const padH     = isMobile ? 28 : isTablet ? 36 : 48;
  
  const chartWidth = Math.min(Math.max(winWidth - sidebarW - padH, 260), 1200);

  const chartHeight = rv({ mobile: 180, tablet: 210, desktop: 250 });
  const labels      = isMobile
    ? ["Jul", "Oct", "Jan", "Apr"]
    : ["Jul 25", "Oct 25", "Jan 26", "Apr 26"];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>↗ Market Overview</Text>
        <Text style={styles.ts}>Live · 3:45 PM</Text>
      </View>

      {/* Index cards — always horizontal scroll so they never wrap */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.indexRow}
      >
        {INDICES.map((idx, i) => (
          <View key={i} style={styles.indexCard}>
            <Text style={styles.indexName} numberOfLines={1}>{idx.name}</Text>
            <Text style={styles.indexValue} numberOfLines={1}>{idx.value}</Text>
            <Text
              style={[styles.indexChange, { color: idx.positive ? colors.green : colors.red }]}
              numberOfLines={1}
            >
              {idx.positive ? "▲" : "▼"} {idx.change}
            </Text>
          </View>
        ))}
      </ScrollView>

      {/* Chart  */}
      <View style={styles.chartWrap}>
        <LineChart
          data={{
            labels,
            datasets: [{ data: [20, 45, 28, 80, 99, 43, 50, 20] }],
          }}
          width={chartWidth}
          height={chartHeight}
          withDots={false}
          withInnerLines={true}
          withOuterLines={false}
          withVerticalLines={false}
          withHorizontalLabels={true}
          chartConfig={{
            backgroundColor: "#fff",
            backgroundGradientFrom: "#fff",
            backgroundGradientTo: "#fff",
            decimalPlaces: 0,
            color: () => colors.blue,
            labelColor: () => "#b0b0b0",
            propsForBackgroundLines: { stroke: "#eee" },
            propsForLabels: { fontSize: isMobile ? 10 : 11 },
            strokeWidth: isMobile ? 2 : 3,
          }}
          bezier
          style={styles.chart}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
    width: "100%",
    borderTopWidth: 1,
    borderColor: colors.border,
    paddingTop: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
  },
  ts: {
    fontSize: 12,
    color: colors.lightText,
  },

  indexRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
    paddingBottom: 2,
  },
  indexCard: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 12,
    minWidth: 140,
  },
  indexName: {
    fontSize: 11,
    color: colors.lightText,
    textTransform: "uppercase",
    letterSpacing: 0.3,
    marginBottom: 5,
  },
  indexValue: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 4,
  },
  indexChange: {
    fontSize: 12,
    fontWeight: "500",
  },

  
  chartWrap: {
    overflow: "hidden",
    borderRadius: 8,
  },
  chart: {
    borderRadius: 8,
  },
});