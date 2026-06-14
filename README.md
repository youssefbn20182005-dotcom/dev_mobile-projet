# Annonce App — Formulaire de Publication d'Annonce

Tunnel de mise en vente d'un produit en React Native (Expo) : saisie de données textuelles + manipulation de fichiers multimédias natifs.

## Fonctionnalités

- **Zone multimédia** : ajout de photos via la **caméra** ou la **galerie** (jusqu'à 5), affichage des miniatures avec badge "Principale" sur la première photo, suppression d'une photo via le bouton ✕.
- **Formulaire** : Titre (max 50 caractères avec compteur), Description détaillée, Prix, Catégorie (menu déroulant bottom-sheet), État de l'objet (menu déroulant). Validation à la soumission avec messages d'erreur par champ.
- **Soumission simulée** : bouton "Publier" → construction d'un objet `FormData` (texte + fichiers binaires référencés par leurs URIs locales) → overlay de chargement animé (~2,5 s) → écran de succès animé avec récapitulatif de l'annonce et référence générée.

## Stack technique

| Contrainte | Implémentation |
|---|---|
| Accès caméra/galerie | `expo-image-picker` (permissions demandées à la volée) |
| Gestion des médias | URIs locales (`file://` / `content://`) conservées dans l'état et passées à `<Image>` et `FormData` |
| Envoi de données | `FormData` avec `append('photos', { uri, name, type })` — voir `src/utils/createAnnonceFormData.js` |

## Structure

```
annonce-app/
├── App.js                          # Bascule formulaire ↔ écran de succès
└── src/
    ├── constants.js                # Catégories, états, couleurs, limites
    ├── components/
    │   ├── PhotoSection.js         # Zone multimédia (caméra/galerie, miniatures, suppression)
    │   ├── TextField.js            # Champ texte avec label, compteur et erreur
    │   ├── SelectField.js          # Menu déroulant (modal bottom-sheet)
    │   └── LoadingOverlay.js       # Animation de chargement (spinner Animated)
    ├── screens/
    │   ├── PublishFormScreen.js    # Formulaire + validation + soumission
    │   └── SuccessScreen.js        # Confirmation animée de mise en ligne
    └── utils/
        └── createAnnonceFormData.js # Construction du FormData + simulation API
```

## Lancer le projet

```bash
cd annonce-app
npm install
npx expo start
```

Puis scanner le QR code avec l'application **Expo Go** (Android/iOS), ou appuyer sur `a` (émulateur Android) / `i` (simulateur iOS).

> Note : l'accès caméra nécessite un appareil physique ou un émulateur avec caméra virtuelle.
