import { Reading, ThingSpeakResponse } from '@/types/readings';

const POLYMER_TYPES = ['PET', 'HDPE', 'PVC', 'LDPE', 'PP', 'PS', 'Other'];

export class ApiService {
  private static mockReadings: Reading[] = [];
  private static mockIndex = 0;

  static initializeMockData() {
    this.mockReadings = Array.from({ length: 100 }, (_, i) => ({
      id: `mock-${i}`,
      voltage: parseFloat((Math.random() * 5).toFixed(3)),
      polymerType: POLYMER_TYPES[Math.floor(Math.random() * POLYMER_TYPES.length)],
      concentration: parseFloat((Math.random() * 100).toFixed(2)),
      timestamp: new Date(Date.now() - i * 60000),
    }));
  }

  static async fetchFromThingSpeak(results: number = 1): Promise<Reading[]> {
    const channelId = process.env.EXPO_PUBLIC_THINGSPEAK_CHANNEL_ID;
    const apiKey = process.env.EXPO_PUBLIC_THINGSPEAK_READ_API_KEY;

    if (!channelId || !apiKey || channelId === 'your_channel_id_here' || apiKey === 'your_read_api_key_here') {
      throw new Error('ThingSpeak credentials not configured. Please update your .env file or enable Mock Mode in Settings.');
    }

    try {
      const response = await fetch(
        `https://api.thingspeak.com/channels/${channelId}/feeds.json?api_key=${apiKey}&results=${results}`
      );

      if (!response.ok) {
        throw new Error(`ThingSpeak API error: ${response.status}. Please check your channel ID and API key.`);
      }

      const data: ThingSpeakResponse = await response.json();

      if (data.feeds && data.feeds.length > 0) {
        return data.feeds.map((feed) => ({
          id: `reading-${feed.entry_id}`,
          voltage: parseFloat(feed.field1 || '0'),
          polymerType: feed.field2 || 'Unknown',
          concentration: parseFloat(feed.field3 || '0'),
          timestamp: new Date(feed.created_at),
        }));
      }

      return [];
    } catch (error) {
      console.error('ThingSpeak fetch error:', error);
      throw error;
    }
  }

  static async fetchLatestReading(): Promise<Reading | null> {
    const readings = await this.fetchFromThingSpeak(1);
    return readings.length > 0 ? readings[0] : null;
  }

  static async fetchHistoricalReadings(count: number = 50): Promise<Reading[]> {
    return this.fetchFromThingSpeak(count);
  }

  static getMockReading(): Reading {
    if (this.mockReadings.length === 0) {
      this.initializeMockData();
    }

    const reading = this.mockReadings[this.mockIndex];
    this.mockIndex = (this.mockIndex + 1) % this.mockReadings.length;

    return {
      ...reading,
      timestamp: new Date(),
    };
  }

  static getMockHistoricalReadings(count: number = 50): Reading[] {
    if (this.mockReadings.length === 0) {
      this.initializeMockData();
    }
    return this.mockReadings.slice(0, count);
  }

  static async fetchReading(mockMode: boolean): Promise<Reading> {
    if (mockMode) {
      return this.getMockReading();
    }

    const reading = await this.fetchLatestReading();
    if (reading) {
      return reading;
    }

    throw new Error('Unable to fetch reading from ThingSpeak');
  }

  static async fetchHistory(mockMode: boolean, count: number = 50): Promise<Reading[]> {
    if (mockMode) {
      return this.getMockHistoricalReadings(count);
    }

    return this.fetchHistoricalReadings(count);
  }
}

ApiService.initializeMockData();
