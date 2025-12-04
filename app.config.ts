import { ExpoConfig } from "@expo/config";

const config: ExpoConfig = {
  name: "MyTobaAdventure",
  slug: "mytoba-adventure",
  version: "1.0.0",
  orientation: "portrait",
  icon: "./assets/icon.png",
  userInterfaceStyle: "light",

  // Splash screen
  splash: {
    image: "./assets/splash.png",
    resizeMode: "contain",
    backgroundColor: "#ffffff",
  },

  scheme: "mytoba",           // untuk deep linking (sudah benar)

  platforms: ["ios", "android", "web"],

  ios: {
    supportsTablet: true,
    bundleIdentifier: "com.example.mytobaadventure",
  },

  android: {
    package: "com.example.mytobaadventure",
    adaptiveIcon: {
      foregroundImage: "./assets/adaptive-icon.png",
      backgroundColor: "#ffffff",
    },
  },

  web: {
    bundler: "metro",
    favicon: "./assets/favicon.png",
  },

  extra: {
    router: {
      origin: false,
    },
  },

  experiments: {
    typedRoutes: true,
  },
};

export default config;
