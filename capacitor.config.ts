import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.mailora.app',
  appName: 'Mailora',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
};

export default config;
