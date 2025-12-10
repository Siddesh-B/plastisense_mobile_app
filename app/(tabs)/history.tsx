import { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Reading } from '@/types/readings';
import { ApiService } from '@/services/api';
import { useApp } from '@/contexts/AppContext';
import { Clock, Droplet } from 'lucide-react-native';

export default function HistoryScreen() {
  const { settings } = useApp();
  const [readings, setReadings] = useState<Reading[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchReadings = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await ApiService.fetchHistory(settings.mockMode, 50);
      setReadings(data);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to fetch history';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchReadings();
  }, []);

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

  const renderItem = ({ item }: { item: Reading }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View
          style={[
            styles.polymerBadge,
            { backgroundColor: `${getPolymerColor(item.polymerType)}20` },
          ]}>
          <Text
            style={[
              styles.polymerText,
              { color: getPolymerColor(item.polymerType) },
            ]}>
            {item.polymerType}
          </Text>
        </View>
        <Text style={styles.timestamp}>
          {item.timestamp.toLocaleDateString()} {item.timestamp.toLocaleTimeString()}
        </Text>
      </View>

      <View style={styles.cardContent}>
        <View style={styles.dataPoint}>
          <Text style={styles.dataLabel}>Voltage</Text>
          <Text style={styles.dataValue}>{item.voltage.toFixed(3)} V</Text>
        </View>
        <View style={styles.dataPoint}>
          <Text style={styles.dataLabel}>Concentration</Text>
          <Text style={styles.dataValue}>
            {item.concentration.toFixed(2)} μg/L
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Clock size={24} color="#0891B2" />
        <Text style={styles.title}>Reading History</Text>
      </View>

      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {readings.length === 0 && !isLoading && !error && (
        <View style={styles.emptyContainer}>
          <Droplet size={48} color="#CBD5E1" />
          <Text style={styles.emptyTitle}>No readings yet</Text>
          <Text style={styles.emptySubtitle}>
            Readings will appear here once data is collected
          </Text>
        </View>
      )}

      <FlatList
        data={readings}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={isLoading} onRefresh={fetchReadings} />
        }
      />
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
  listContent: {
    padding: 16,
    gap: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  polymerBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  polymerText: {
    fontSize: 14,
    fontWeight: '700',
  },
  timestamp: {
    fontSize: 12,
    color: '#94A3B8',
  },
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  dataPoint: {
    alignItems: 'center',
  },
  dataLabel: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 4,
  },
  dataValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
  errorContainer: {
    backgroundColor: '#FEE2E2',
    padding: 16,
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 8,
  },
  errorText: {
    color: '#DC2626',
    fontSize: 14,
    textAlign: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#64748B',
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 8,
  },
});
