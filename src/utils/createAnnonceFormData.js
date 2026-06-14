/**
 * Construit l'objet FormData envoyé à l'API : champs texte + fichiers binaires.
 *
 * Chaque photo locale est référencée par son URI système (file:// ou content://).
 * En React Native, fournir { uri, name, type } à FormData.append suffit pour
 * que le runtime lise le fichier et l'envoie en multipart/form-data.
 */
export function createAnnonceFormData({ title, description, price, category, condition, photos }) {
  const formData = new FormData();

  formData.append('title', title.trim());
  formData.append('description', description.trim());
  formData.append('price', String(Number(price)));
  formData.append('category', category);
  formData.append('condition', condition);

  photos.forEach((photo, index) => {
    const uriParts = photo.uri.split('.');
    const extension = uriParts[uriParts.length - 1].toLowerCase();

    formData.append('photos', {
      uri: photo.uri,
      name: photo.fileName ?? `photo_${index + 1}.${extension}`,
      type: photo.mimeType ?? `image/${extension === 'jpg' ? 'jpeg' : extension}`,
    });
  });

  return formData;
}

/** Simule l'appel API réel (POST multipart) avec une latence réseau. */
export function submitAnnonce(formData) {
  return new Promise((resolve) => {
    // En production : fetch('https://api.example.com/annonces', { method: 'POST', body: formData })
    setTimeout(() => {
      resolve({ ok: true, id: Math.random().toString(36).slice(2, 10).toUpperCase() });
    }, 2500);
  });
}
