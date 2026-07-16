<<<<<<< HEAD
# RistoCash - Application d'Épargne Collective

Application mobile de tontine digitale pour l'Afrique centrale (Congo-Brazzaville, RDC), construite avec Expo et React Native.

## 🎯 Fonctionnalités

- **Onboarding complet** : Splash screen, présentation en 3 slides, choix inscription/connexion
- **Authentification** : Inscription, vérification OTP, connexion, récupération mot de passe
- **Dashboard** : Résumé des tontines actives, prochain bénéficiaire, membres en retard, actions rapides
- **Gestion des Tontines** : Création (wizard 3 étapes), rejoindre par code, détail complet
- **Membres** : Liste avec statuts, fiche détaillée, actions admin
- **Cotisations** : Historique, paiement Mobile Money, reçu de paiement
- **Tours & Distribution** : Ordre de rotation, tirage aléatoire animé, distribution
- **Notifications** : Centre de notifications, journal d'activité sécurisé
- **Profil** : Score de fiabilité avec jauge, informations personnelles, paramètres sécurité

## 🎨 Design System

### Couleurs
- `green-dark`: #1A7A2E (actions positives, confiance)
- `green-mid`: #2EAA3F
- `green-light`: #4DC45F
- `yellow`: #F5A623 (attention, énergie)
- `yellow-light`: #FFD04B
- `bg-light`: #F9FBF7 (fond principal)
- `text-dark`: #1A2E1C
- `text-muted`: #6B8C6E
- `surface`: #FFFFFF
- `surface2`: #EEF5EF
- `border`: #D4E8D6
- `red-soft`: #C24A3D (erreurs, retard)

### Typographie
- **Hammersmith One**: Titres et éléments premium
- **DM Sans**: Corps de texte
- **DM Mono**: Chiffres, montants, labels techniques

## 🚀 Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npx expo start

# Sur iOS
npm run ios

# Sur Android
npm run android

# Sur web
npm run web
```

## 📁 Structure du Projet

```
ristocashApp/
├── app/                    # Expo Router (file-based routing)
│   ├── (onboarding)/       # Onboarding screens
│   ├── (auth)/             # Authentication screens
│   ├── (tabs)/             # Main tabs (Accueil, Tontines, Notifications, Profil)
│   ├── tontine/            # Tontine detail & management
│   ├── cotisation/         # Payment screens
│   └── member/             # Member profiles
├── components/             # Reusable UI components
│   ├── ScoreGauge.tsx
│   ├── StatusBadge.tsx
│   ├── TontineCard.tsx
│   ├── MemberRow.tsx
│   ├── AmountText.tsx
│   ├── PrimaryButton.tsx
│   ├── SecondaryButton.tsx
│   ├── IconButton.tsx
│   ├── EmptyState.tsx
│   ├── LiveDrawAnimation.tsx
│   ├── BottomSheet.tsx
│   └── Skeleton.tsx
├── constants/              # Design tokens
│   ├── colors.ts
│   ├── typography.ts
│   └── spacing.ts
├── mocks/                  # Mock data
│   ├── users.ts
│   ├── tontines.ts
│   ├── members.ts
│   ├── tours.ts
│   ├── cotisations.ts
│   ├── notifications.ts
│   └── activityLog.ts
├── services/               # API layer (simulated)
│   ├── delay.ts
│   ├── authService.ts
│   ├── tontineService.ts
│   ├── cotisationService.ts
│   ├── notificationService.ts
│   └── userService.ts
├── store/                  # Zustand state management
│   └── useStore.ts
├── types/                  # TypeScript types
│   └── index.ts
└── package.json
```

## 🧭 Navigation

L'application utilise Expo Router avec une navigation file-based :

### Onboarding (non authentifié)
- `/` → Splash screen
- `/slides` → Présentation 3 slides
- `/` → Choix inscription/connexion

### Authentification
- `/signup` → Inscription
- `/verify` → Vérification OTP
- `/login` → Connexion
- `/forgot` → Mot de passe oublié

### Tabs (post-login)
- `/` → Accueil/Dashboard
- `/tontines` → Liste des tontines
- `/notifications` → Centre de notifications
- `/profile` → Profil utilisateur

### Écrans secondaires
- `/tontine/[id]` → Détail tontine
- `/tontine/create` → Créer tontine (wizard)
- `/tontine/join` → Rejoindre tontine
- `/tontine/members` → Liste membres
- `/tontine/cotisations` → Historique cotisations
- `/tontine/tours` → Tours & distribution
- `/tontine/draw` → Tirage aléatoire
- `/cotisation/pay` → Payer cotisation
- `/cotisation/receipt` → Reçu de paiement
- `/member/[id]` → Profil membre

## 📊 Score de Fiabilité

Le score de fiabilité est calculé sur 100 points :

- **40 pts** : Paiements à temps
- **20 pts** : Zéro retard sur 6 derniers mois
- **20 pts** : Tontines complétées sans incident
- **10 pts** : Ancienneté sur la plateforme
- **10 pts** : Profil complet + identité vérifiée

### Paliers
- **90–100** : Excellent (vert foncé, badge or)
- **75–89** : Fiable (vert)
- **60–74** : Acceptable (jaune, caution doublée)
- **40–59** : Risqué (orange, accès restreint)
- **0–39** : Bloqué (rouge doux, exclusion)

## 🔧 Stack Technique

- **Expo** (managed workflow) ~51.0.0
- **React Native** 0.74.0
- **TypeScript**
- **Expo Router** (navigation file-based)
- **Zustand** (gestion d'état)
- **React Native Reanimated** (animations)
- **NativeWind** (Tailwind pour RN)
- **Lucide React Native** (icônes)
- **Expo Google Fonts** (Hammersmith One, DM Sans, DM Mono)

## 📝 Données Mockées

Toutes les données sont mockées dans le dossier `mocks/` avec des noms congolais/RDC réalistes. La couche `services/` simule les appels API avec des délais réseau pour faciliter le branchement futur sur un vrai backend NestJS.

## 🚧 À Faire (backend réel)

- Intégration API NestJS
- Auth JWT/OTP réelle
- Intégration Mobile Money
- Moteur de rotation réel
- Signatures multi-sig
- Webhooks

## 📄 Licence

Ce projet est une démonstration technique pour RistoCash.
=======
# Risto-cash
>>>>>>> ced0a7440806f2234f0c9c3835675caa4e8e011a
