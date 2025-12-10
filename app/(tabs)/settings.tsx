import { View, Text, StyleSheet, Switch, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '@/contexts/AppContext';
import { Settings as SettingsIcon, Zap, RefreshCw, TestTube } from 'lucide-react-native';

export default function SettingsScreen() {
  const { settings, updateSettings } = useApp();

  const refreshIntervals = [
    { label: '3 seconds', value: 3000 },
    { label: '5 seconds', value: 5000 },
    { label: '10 seconds', value: 10000 },
    { label: '30 seconds', value: 30000 },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <SettingsIcon size={24} color="#0891B2" />
        <Text style={styles.title}>Settings</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data Source</Text>
          <View style={styles.settingCard}>
            <View style={styles.settingHeader}>
              <TestTube size={20} color="#0891B2" />
              <Text style={styles.settingLabel}>Mock Mode</Text>
            </View>
            <Switch
              value={settings.mockMode}
              onValueChange={(value) => updateSettings({ mockMode: value })}
              trackColor={{ false: '#E2E8F0', true: '#BAE6FD' }}
              thumbColor={settings.mockMode ? '#0891B2' : '#94A3B8'}
            />
          </View>
          <Text style={styles.helpText}>
            Enable to use simulated data for testing without hardware or ThingSpeak connection
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Update Frequency</Text>
          <View style={styles.settingCard}>
            <View style={styles.settingHeader}>
              <RefreshCw size={20} color="#0891B2" />
              <Text style={styles.settingLabel}>Refresh Interval</Text>
            </View>
          </View>

          {refreshIntervals.map((interval) => (
            <TouchableOpacity
              key={interval.value}
              style={[
                styles.optionButton,
                settings.refreshInterval === interval.value &&
                  styles.optionButtonActive,
              ]}
              onPress={() =>
                updateSettings({ refreshInterval: interval.value })
              }>
              <Text
                style={[
                  styles.optionText,
                  settings.refreshInterval === interval.value &&
                    styles.optionTextActive,
                ]}>
                {interval.label}
              </Text>
            </TouchableOpacity>
          ))}
          <Text style={styles.helpText}>
            How often the app fetches new readings from the sensor
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>PlastiSense</Text>
            <Text style={styles.infoSubtitle}>Microplastic Detection System</Text>
            <Text style={styles.infoDescription}>
              PlastiSense uses optical sensors and machine learning to detect and classify microplastics in water samples. The system measures voltage values and classifies polymer types with their concentration levels.
            </Text>
            <View style={styles.versionContainer}>
              <Text style={styles.versionText}>Version 1.0.0</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Connection Info</Text>
          <View style={styles.connectionCard}>
            <View style={styles.connectionRow}>
              <Text style={styles.connectionLabel}>Backend URL:</Text>
              <Text style={styles.connectionValue}>
                {process.env.EXPO_PUBLIC_BACKEND_URL || 'Not configured'}
              </Text>
            </View>
            <View style={styles.connectionRow}>
              <Text style={styles.connectionLabel}>ThingSpeak Channel:</Text>
              <Text style={styles.connectionValue}>
                {process.env.EXPO_PUBLIC_THINGSPEAK_CHANNEL_ID || 'Not configured'}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F9FF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    gap: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0891B2',
  },
  content: {
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 12,
  },
  settingCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  settingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
  helpText: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 8,
    lineHeight: 18,
  },
  optionButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    marginTop: 8,
    borderWidth: 2,
    borderColor: '#E2E8F0',
  },
  optionButtonActive: {
    borderColor: '#0891B2',
    backgroundColor: '#F0F9FF',
  },
  optionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
    textAlign: 'center',
  },
  optionTextActive: {
    color: '#0891B2',
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0891B2',
    marginBottom: 4,
  },
  infoSubtitle: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 12,
  },
  infoDescription: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 21,
    marginBottom: 16,
  },
  versionContainer: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  versionText: {
    fontSize: 12,
    color: '#94A3B8',
    textAlign: 'center',
  },
  connectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  connectionRow: {
    marginBottom: 12,
  },
  connectionLabel: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 4,
  },
  connectionValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },
});
