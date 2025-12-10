declare global {
  namespace NodeJS {
    interface ProcessEnv {
      EXPO_PUBLIC_BACKEND_URL?: string;
      EXPO_PUBLIC_PLASTISENSE_KEY?: string;
      EXPO_PUBLIC_THINGSPEAK_CHANNEL_ID?: string;
      EXPO_PUBLIC_THINGSPEAK_READ_API_KEY?: string;
    }
  }
}

export {};
