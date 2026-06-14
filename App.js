import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet } from 'react-native';
import PublishFormScreen from './src/screens/PublishFormScreen';
import SuccessScreen from './src/screens/SuccessScreen';
import { COLORS } from './src/constants';

export default function App() {
  // Annonce publiée : null = formulaire affiché, sinon écran de succès.
  const [publishedAnnonce, setPublishedAnnonce] = useState(null);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      {publishedAnnonce ? (
        <SuccessScreen
          annonce={publishedAnnonce}
          onNewAnnonce={() => setPublishedAnnonce(null)}
        />
      ) : (
        <PublishFormScreen onPublished={setPublishedAnnonce} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: 24,
  },
});
