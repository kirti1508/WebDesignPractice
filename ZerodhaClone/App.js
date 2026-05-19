import React, { useState } from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { StatusBar, StyleSheet } from "react-native";

import DashboardScreen  from "./src/screens/DashboardScreen";
import OrdersScreen     from "./src/screens/OrdersScreen";
import HoldingsScreen   from "./src/screens/HoldingsScreen";
import PositionsScreen  from "./src/screens/PositionsScreen";
import FundsScreen      from "./src/screens/FundsScreen";
import Layout           from "./src/components/Layout";
import colors           from "./src/constants/colors";

export default function App() {
  const [activeTab, setActiveTab] = useState("Dashboard");

  const renderScreen = () => {
    switch (activeTab) {
      case "Dashboard": return <DashboardScreen />;
      case "Orders":    return <OrdersScreen />;
      case "Holdings":  return <HoldingsScreen />;
      case "Positions": return <PositionsScreen />;
      case "Funds":     return <FundsScreen />;
      default:          return <DashboardScreen />;
    }
  };

  return (
    <SafeAreaProvider>
      {/* top/left/right handled here; bottom handled per-screen inside ScrollView */}
      <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
        <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
          {renderScreen()}
        </Layout>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
});