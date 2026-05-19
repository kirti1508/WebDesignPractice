import React, { useState } from "react";
import { View, StyleSheet, TouchableOpacity, Platform } from "react-native";

import TopBar  from "./TopBar";
import Sidebar from "./Sidebar";
import colors  from "../constants/colors";
import { useResponsive } from "../utils/responsive";

export default function Layout({ children, activeTab, setActiveTab }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isMobile, isLaptop, isWidescreen, isSmallTablet, rv } = useResponsive();

  const contentPadH = rv({ mobile: 14, tablet: 18, desktop: isLaptop ? 24 : 30 });

  return (
    <View style={styles.root}>
      <TopBar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onMenuPress={() => setSidebarOpen(true)}
      />

      {/* Body row */}
      <View style={styles.body}>

        {/* ── Tablet / Desktop: inline sidebar, always visible ── */}
        {!isMobile && <Sidebar visible={true} />}

        {/* ── Mobile: backdrop + drawer, only when open ── */}
        {isMobile && sidebarOpen && (
          <>
            {/* Dim backdrop — tap to close */}
            <TouchableOpacity
              style={styles.backdrop}
              activeOpacity={1}
              onPress={() => setSidebarOpen(false)}
            />
            {/* Sidebar renders itself as position:absolute drawer */}
            <Sidebar visible={true} onClose={() => setSidebarOpen(false)} />
          </>
        )}

       
        <View style={[styles.content, { paddingHorizontal: contentPadH }]}>
          {children}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#fafafb",
  },

  body: {
    flex: 1,
    flexDirection: "row",
    position: "relative",   
    overflow: "hidden",     
  },

  content: {
    flex: 1,
    paddingTop: 18,
    paddingBottom: Platform.OS === "ios" ? 34 : 20,
  },

  
  backdrop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.42)",
    zIndex: 8998,
    elevation: 8998,
  },
});