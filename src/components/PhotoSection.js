import { useCallback } from 'react';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { COLORS, MAX_PHOTOS } from '../constants';

const PICKER_OPTIONS = {
  mediaTypes: ['images'],
  quality: 0.8,
  allowsMultipleSelection: true,
  selectionLimit: MAX_PHOTOS,
};

export default function PhotoSection({ photos, onChange }) {
  const remaining = MAX_PHOTOS - photos.length;

  const appendAssets = useCallback(
    (assets) => {
      const accepted = assets.slice(0, remaining).map((asset) => ({
        uri: asset.uri,
        fileName: asset.fileName,
        mimeType: asset.mimeType,
      }));
      if (assets.length > remaining) {
        Alert.alert('Limite atteinte', `Maximum ${MAX_PHOTOS} photos par annonce.`);
      }
      onChange([...photos, ...accepted]);
    },
    [photos, remaining, onChange]
  );

  const openGallery = useCallback(async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission refusée', "Autorisez l'accès à la galerie dans les réglages.");
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      ...PICKER_OPTIONS,
      selectionLimit: remaining,
    });
    if (!result.canceled) appendAssets(result.assets);
  }, [remaining, appendAssets]);

  const openCamera = useCallback(async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission refusée', "Autorisez l'accès à la caméra dans les réglages.");
      return;
    }
    const result = await ImagePicker.launchCameraAsync({ mediaTypes: ['images'], quality: 0.8 });
    if (!result.canceled) appendAssets(result.assets);
  }, [appendAssets]);

  const handleAddPress = useCallback(() => {
    Alert.alert('Ajouter une photo', 'Choisissez une source', [
      { text: 'Prendre une photo', onPress: openCamera },
      { text: 'Galerie', onPress: openGallery },
      { text: 'Annuler', style: 'cancel' },
    ]);
  }, [openCamera, openGallery]);

  const removePhoto = useCallback(
    (uri) => {
      onChange(photos.filter((photo) => photo.uri !== uri));
    },
    [photos, onChange]
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.label}>Photos du produit</Text>
        <Text style={styles.counter}>
          {photos.length}/{MAX_PHOTOS}
        </Text>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {photos.map((photo, index) => (
          <View key={photo.uri} style={styles.thumbWrapper}>
            <Image source={{ uri: photo.uri }} style={styles.thumb} />
            {index === 0 && (
              <View style={styles.mainBadge}>
                <Text style={styles.mainBadgeText}>Principale</Text>
              </View>
            )}
            <Pressable
              style={styles.deleteButton}
              hitSlop={8}
              onPress={() => removePhoto(photo.uri)}
              accessibilityLabel="Supprimer la photo"
            >
              <Text style={styles.deleteText}>✕</Text>
            </Pressable>
          </View>
        ))}

        {remaining > 0 && (
          <Pressable style={styles.addButton} onPress={handleAddPress}>
            <Text style={styles.addIcon}>📷</Text>
            <Text style={styles.addText}>Ajouter</Text>
          </Pressable>
        )}
      </ScrollView>

      {photos.length === 0 && (
        <Text style={styles.hint}>Ajoutez jusqu'à {MAX_PHOTOS} photos pour attirer plus d'acheteurs.</Text>
      )}
    </View>
  );
}

const THUMB_SIZE = 96;

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
  },
  counter: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  row: {
    gap: 10,
    paddingVertical: 4,
  },
  thumbWrapper: {
    width: THUMB_SIZE,
    height: THUMB_SIZE,
  },
  thumb: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
    backgroundColor: COLORS.border,
  },
  mainBadge: {
    position: 'absolute',
    bottom: 6,
    left: 6,
    backgroundColor: 'rgba(0,0,0,0.65)',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  mainBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '600',
  },
  deleteButton: {
    position: 'absolute',
    top: -6,
    right: -6,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: COLORS.danger,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
  },
  deleteText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
  addButton: {
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: 12,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: COLORS.primary,
    backgroundColor: '#FFF4EF',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  addIcon: {
    fontSize: 22,
  },
  addText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
  },
  hint: {
    marginTop: 8,
    fontSize: 12,
    color: COLORS.textSecondary,
  },
});
