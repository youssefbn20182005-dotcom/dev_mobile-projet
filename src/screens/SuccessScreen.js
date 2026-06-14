import { useEffect, useRef } from 'react';
import { Animated, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CATEGORIES, COLORS, CONDITIONS } from '../constants';

export default function SuccessScreen({ annonce, onNewAnnonce }) {
  const scale = useRef(new Animated.Value(0)).current;
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.spring(scale, {
        toValue: 1,
        friction: 4,
        tension: 60,
        useNativeDriver: true,
      }),
      Animated.timing(fade, { toValue: 1, duration: 350, useNativeDriver: true }),
    ]).start();
  }, [scale, fade]);

  const categoryLabel = CATEGORIES.find((c) => c.id === annonce.category)?.label;
  const conditionLabel = CONDITIONS.find((c) => c.id === annonce.condition)?.label;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Animated.View style={[styles.badge, { transform: [{ scale }] }]}>
        <Text style={styles.badgeIcon}>✓</Text>
      </Animated.View>

      <Animated.View style={[styles.body, { opacity: fade }]}>
        <Text style={styles.title}>Annonce publiée !</Text>
        <Text style={styles.subtitle}>
          Votre annonce est maintenant en ligne et visible par les acheteurs.
        </Text>
        <Text style={styles.reference}>Référence : #{annonce.id}</Text>

        <View style={styles.card}>
          {annonce.photos.length > 0 && (
            <Image source={{ uri: annonce.photos[0].uri }} style={styles.cover} />
          )}
          <View style={styles.cardBody}>
            <Text style={styles.cardTitle} numberOfLines={1}>
              {annonce.title}
            </Text>
            <Text style={styles.cardPrice}>{Number(annonce.price).toLocaleString('fr-FR')} €</Text>
            <View style={styles.tagRow}>
              <Text style={styles.tag}>{categoryLabel}</Text>
              <Text style={styles.tag}>{conditionLabel}</Text>
              <Text style={styles.tag}>
                {annonce.photos.length} photo{annonce.photos.length > 1 ? 's' : ''}
              </Text>
            </View>
          </View>
        </View>

        <Pressable style={styles.button} onPress={onNewAnnonce}>
          <Text style={styles.buttonText}>Publier une autre annonce</Text>
        </Pressable>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  badge: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: COLORS.success,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    elevation: 6,
    shadowColor: COLORS.success,
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },
  badgeIcon: {
    color: '#fff',
    fontSize: 46,
    fontWeight: '700',
  },
  body: {
    width: '100%',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 6,
    lineHeight: 20,
  },
  reference: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.primary,
    marginBottom: 24,
  },
  card: {
    width: '100%',
    backgroundColor: COLORS.card,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 28,
  },
  cover: {
    width: '100%',
    height: 180,
    backgroundColor: COLORS.border,
  },
  cardBody: {
    padding: 16,
    gap: 6,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
  },
  cardPrice: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.primary,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  tag: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
    backgroundColor: COLORS.background,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    overflow: 'hidden',
  },
  button: {
    width: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
