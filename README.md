# PlastiSense Mobile App

A React Native mobile application for detecting and classifying microplastics in water samples using optical sensors and machine learning.

## Features

- **Real-time Monitoring**: View live voltage readings, polymer types, and concentration levels
- **Historical Data**: Browse past readings stored in Supabase database
- **Mock Mode**: Test the app without hardware using simulated data
- **Error Handling**: Robust connection error handling with user-friendly messages
- **Animated UI**: Smooth loading screen and intuitive user interface
- **Configurable**: Adjustable refresh intervals and data source options

## Architecture

### Frontend
- **Framework**: React Native with Expo
- **Navigation**: Expo Router with tab-based navigation
- **State Management**: React Context API
- **UI**: Custom styled components with Lucide React Native icons
- **Animations**: React Native Reanimated

### Backend Integration
The app supports multiple data sources:
1. **ThingSpeak Cloud**: Direct integration with ThingSpeak API
2. **Django Backend**: Optional custom backend (configure BACKEND_URL)
3. **Mock Mode**: Simulated data for testing

### Database
- **Supabase**: PostgreSQL database for storing historical readings
- **Table**: `readings` with voltage, polymer_type, concentration, and timestamp

## Setup Instructions

### 1. Environment Variables

Create or update `.env` file with these variables:

```env
# Supabase (Already configured)
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Backend Configuration (Optional)
EXPO_PUBLIC_BACKEND_URL=http://your-backend-url:8000

# PlastiSense API Key (Optional)
EXPO_PUBLIC_PLASTISENSE_KEY=your_api_key

# ThingSpeak Configuration
EXPO_PUBLIC_THINGSPEAK_CHANNEL_ID=your_channel_id
EXPO_PUBLIC_THINGSPEAK_READ_API_KEY=your_read_api_key
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run the App

```bash
npm run dev
```

Then:
- **iOS**: Scan QR code with Camera app
- **Android**: Scan QR code with Expo Go app
- **Web**: Press 'w' to open in browser

## Using the App

### Dashboard Tab
- Displays current reading with voltage, polymer type, and concentration
- Auto-refreshes based on configured interval
- Pull to refresh manually
- Shows connection status and mode indicator

### History Tab
- Browse all past readings from database
- Color-coded polymer type badges
- Pull to refresh to fetch latest data
- Shows timestamp for each reading

### Settings Tab
- **Mock Mode Toggle**: Enable to use simulated data
- **Refresh Interval**: Choose update frequency (3s, 5s, 10s, 30s)
- **About**: App information and version
- **Connection Info**: View configured endpoints

## Mock Mode

Mock mode generates realistic simulated readings for testing:
- Random voltage values (0-5V)
- Various polymer types (PET, HDPE, PVC, LDPE, PP, PS, Other)
- Random concentrations (0-100 μg/L)
- Automatic timestamps

Enable Mock Mode in Settings to test without hardware or network connection.

## ThingSpeak Integration

The Raspberry Pi should send data to ThingSpeak with this format:
- **Field 1**: Voltage value (numeric)
- **Field 2**: Polymer type (text: PET, HDPE, etc.)
- **Field 3**: Concentration in μg/L (numeric)

The app fetches the latest reading from ThingSpeak periodically.

## Django Backend (Optional)

If using a custom Django backend, implement this endpoint:

```
GET /api/readings/latest
```

Response format:
```json
{
  "id": "uuid",
  "voltage": 2.45,
  "polymer_type": "PET",
  "concentration": 12.34,
  "timestamp": "2023-12-09T10:30:00Z"
}
```

Include `X-API-Key` header if PLASTISENSE_KEY is configured.

## Database Schema

The Supabase database includes a `readings` table:

```sql
CREATE TABLE readings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  voltage numeric NOT NULL,
  polymer_type text NOT NULL,
  concentration numeric NOT NULL,
  created_at timestamptz DEFAULT now()
);
```

Row Level Security (RLS) is enabled with public read/insert policies for testing.

## Troubleshooting

### Connection Errors
1. Enable **Mock Mode** in Settings to verify app functionality
2. Check environment variables are correctly configured
3. Verify ThingSpeak channel is active and API key is valid
4. Test backend endpoint manually if using Django

### No Data Showing
1. Enable Mock Mode to confirm UI is working
2. Check ThingSpeak has recent data
3. Verify Supabase database connection
4. Check app logs for specific errors

### Expo Go Issues
1. Ensure device and computer are on same network
2. Try restarting Expo dev server
3. Clear Expo Go cache and reload

## Technology Stack

- React Native 0.81.4
- Expo SDK 54
- Expo Router 6
- React Native Reanimated 4
- Supabase JS Client 2.58
- Lucide React Native (icons)
- TypeScript 5.9

## License

This project is part of a hardware microplastics detection system.
