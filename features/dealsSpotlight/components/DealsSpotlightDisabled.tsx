import { StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';

export function DealsSpotlightDisabled() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Deals Spotlight is not available</Text>
      <Text style={styles.body}>
        This feature is currently turned off via remote config. Please check back later.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  body: {
    marginTop: 10,
    fontSize: 14,
    opacity: 0.8,
    textAlign: 'center',
  },
});


