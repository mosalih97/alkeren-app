import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.alkeren.app',
    appName: 'Alkeren',
      webDir: 'build',

        server: {
            url: 'https://alkeren.com',
                cleartext: false
                  }
                  };

                  export default config;