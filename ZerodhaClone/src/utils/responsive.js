import { Dimensions, Platform, useWindowDimensions } from "react-native";


const snap = Dimensions.get("window");

export const screenWidth  = snap.width;
export const screenHeight = snap.height;


export const isMobile   = snap.width < 768;
export const isTablet   = snap.width >= 768 && snap.width < 1024;
export const isDesktop  = snap.width >= 1024;

export const isSmallPhone  = snap.width < 375;
export const isMediumPhone = snap.width >= 375 && snap.width < 414;
export const isLargePhone  = snap.width >= 414 && snap.width < 768;

export const isSmallTablet = snap.width >= 768  && snap.width < 900;
export const isLargeTablet = snap.width >= 900  && snap.width < 1024;
export const isLaptop      = snap.width >= 1024 && snap.width < 1440;
export const isWidescreen  = snap.width >= 1440;

export const isIOS     = Platform.OS === "ios";
export const isAndroid = Platform.OS === "android";
export const isWeb     = Platform.OS === "web";
export const isMac     = Platform.OS === "macos";


export function useResponsive() {
  const { width, height } = useWindowDimensions();
  return {
    width,
    height,
    isMobile:      width < 768,
    isTablet:      width >= 768  && width < 1024,
    isDesktop:     width >= 1024,
    isSmallPhone:  width < 375,
    isMediumPhone: width >= 375  && width < 414,
    isLargePhone:  width >= 414  && width < 768,
    isSmallTablet: width >= 768  && width < 900,
    isLargeTablet: width >= 900  && width < 1024,
    isLaptop:      width >= 1024 && width < 1440,
    isWidescreen:  width >= 1440,
    isLandscape:   width > height,
    isPortrait:    height >= width,
    
    rv: ({ mobile, tablet, desktop, smallPhone, widescreen } = {}) => {
      if (width < 375  && smallPhone  !== undefined) return smallPhone;
      if (width < 768)  return mobile;
      if (width < 1024) return tablet  !== undefined ? tablet  : mobile;
      if (width >= 1440 && widescreen !== undefined) return widescreen;
      return desktop !== undefined ? desktop : tablet !== undefined ? tablet : mobile;
    },
  };
}


export function rv({ mobile, tablet, desktop, smallPhone, widescreen } = {}) {
  const w = snap.width;
  if (w < 375  && smallPhone  !== undefined) return smallPhone;
  if (w < 768)  return mobile;
  if (w < 1024) return tablet  !== undefined ? tablet  : mobile;
  if (w >= 1440 && widescreen !== undefined) return widescreen;
  return desktop !== undefined ? desktop : tablet !== undefined ? tablet : mobile;
}

export const fontScale = isSmallPhone ? 0.9 : isWidescreen ? 1.05 : 1;
export const rf = (size) => Math.round(size * fontScale);

export default { screenWidth, screenHeight, isMobile, isTablet, isDesktop,
  isSmallPhone, isMediumPhone, isLargePhone, isSmallTablet, isLargeTablet,
  isLaptop, isWidescreen, isIOS, isAndroid, isWeb, isMac, rv, rf, useResponsive };