import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import PhotoSection from '../components/PhotoSection';
import TextField from '../components/TextField';
import SelectField from '../components/SelectField';
import LoadingOverlay from '../components/LoadingOverlay';
import { CATEGORIES, COLORS, CONDITIONS, TITLE_MAX_LENGTH } from '../constants';
import { createAnnonceFormData, submitAnnonce } from '../utils/createAnnonceFormData';

const INITIAL_FORM = {
  title: '',
  description: '',
  price: '',
  category: null,
  condition: null,
};

export default function PublishFormScreen({ onPublished }) {
  const [photos, setPhotos] = useState([]);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (photos.length === 0) next.photos = 'Ajoutez au moins une photo.';
    if (!form.title.trim()) next.title = 'Le titre est obligatoire.';
    if (form.description.trim().length < 10)
      next.description = 'Décrivez votre produit (10 caractères minimum).';
    const price = Number(form.price.replace(',', '.'));
    if (!form.price || Number.isNaN(price) || price <= 0)
      next.price = 'Saisissez un prix valide.';
    if (!form.category) next.category = 'Choisissez une catégorie.';
    if (!form.condition) next.condition = "Indiquez l'état de l'objet.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handlePublish = async () => {
    if (!validate()) return;

    setSubmitting(true);
    const formData = createAnnonceFormData({
      ...form,
      price: form.price.replace(',', '.'),
      photos,
    });
    const response = await submitAnnonce(formData);
    setSubmitting(false);

    onPublished({
      id: response.id,
      ...form,
      price: form.price.replace(',', '.'),
      photos,
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.heading}>Déposer une annonce</Text>
        <Text style={styles.subheading}>
          Renseignez les informations de votre produit pour le mettre en vente.
        </Text>

        <PhotoSection photos={photos} onChange={setPhotos} />
        {errors.photos ? <Text style={styles.photoError}>{errors.photos}</Text> : null}

        <View style={styles.divider} />

        <TextField
          label="Titre"
          placeholder="Ex : iPhone 13 Pro 256 Go"
          value={form.title}
          onChangeText={(text) => setField('title', text)}
          maxLength={TITLE_MAX_LENGTH}
          error={errors.title}
        />

        <TextField
          label="Description"
          placeholder="Décrivez votre produit : caractéristiques, défauts éventuels, raison de la vente…"
          value={form.description}
          onChangeText={(text) => setField('description', text)}
          multiline
          error={errors.description}
        />

        <TextField
          label="Prix (€)"
          placeholder="Ex : 450"
          value={form.price}
          onChangeText={(text) => setField('price', text)}
          keyboardType="decimal-pad"
          error={errors.price}
        />

        <SelectField
          label="Catégorie"
          placeholder="Sélectionnez une catégorie"
          options={CATEGORIES}
          value={form.category}
          onSelect={(id) => setField('category', id)}
          error={errors.category}
        />

        <SelectField
          label="État de l'objet"
          placeholder="Sélectionnez l'état"
          options={CONDITIONS}
          value={form.condition}
          onSelect={(id) => setField('condition', id)}
          error={errors.condition}
        />

        <Pressable
          style={({ pressed }) => [styles.publishButton, pressed && styles.publishButtonPressed]}
          onPress={handlePublish}
        >
          <Text style={styles.publishText}>Publier l'annonce</Text>
        </Pressable>
      </ScrollView>

      <LoadingOverlay visible={submitting} />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 20,
    paddingBottom: 48,
  },
  heading: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 6,
  },
  subheading: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 24,
    lineHeight: 20,
  },
  photoError: {
    fontSize: 12,
    color: COLORS.danger,
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 20,
  },
  publishButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 17,
    alignItems: 'center',
    marginTop: 8,
    elevation: 3,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  publishButtonPressed: {
    backgroundColor: COLORS.primaryDark,
  },
  publishText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
