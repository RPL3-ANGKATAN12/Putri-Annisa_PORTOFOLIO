import { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.example.portofolio",
  appName: "Portofolio",
  webDir: "dist",
  server: {
    androidScheme: "https",
  },
};

export default config;
