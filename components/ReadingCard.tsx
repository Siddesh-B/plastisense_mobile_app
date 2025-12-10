import { View, Text, StyleSheet } from 'react-native';
import { Reading } from '@/types/readings';
import { Droplet, Activity, Beaker } from 'lucide-react-native';

interface ReadingCardProps {
  reading: Reading;
}

export default function ReadingCard({ reading }: ReadingCardProps) {
  const getPolymerColor = (type: string) => {
    const colors: Record<string, string> = {
      PET: '#3B82F6',
      HDPE: '#10B981',
      PVC: '#F59E0B',
      LDPE: '#8B5CF6',
      PP: '#EC4899',
      PS: '#EF4444',
      Other: '#6B7280',
    };
    return colors[type] || '#6B7280';
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Droplet size={24} color="#0891B2" />
        <Text style={styles.headerTitle}>Current Reading</Text>
      </View>

      <View style={styles.mainReading}>
        <View style={styles.readingItem}>
          <Activity size={20} color="#64748B" />
          <Text style={styles.readingLabel}>Voltage</Text>
          <Text style={styles.readingValue}>{reading.voltage.toFixed(3)} V</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.readingItem}>
          <Beaker size={20} color={getPolymerColor(reading.polymerType)} />
          <Text style={styles.readingLabel}>Polymer Type</Text>
          <Text
            style={[
              styles.readingValue,
              { color: getPolymerColor(reading.polymerType) },
            ]}>
            {reading.polymerType}
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.readingItem}>
          <Droplet size={20} color="#0891B2" />
          <Text style={styles.readingLabel}>Concentration</Text>
          <Text style={styles.readingValue}>
            {reading.concentration.toFixed(2)} μg/L
          </Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.timestamp}>
          Last updated: {reading.timestamp.toLocaleTimeString()}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    marginVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    marginLeft: 8,
  },
  mainReading: {
    gap: 16,
  },
  readingItem: {
    alignItems: 'center',
    gap: 8,
  },
  readingLabel: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  readingValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1E293B',
  },
  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
  },
  footer: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  timestamp: {
    fontSize: 12,
    color: '#94A3B8',
    textAlign: 'center',
  },
});
