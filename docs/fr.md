# OhmConnect

Indique dans Gladys si une **OhmHour** (événement d’effacement) [OhmConnect](https://www.ohmconnect.com) est active. Le service est disponible aux États-Unis et s’utilise via le cloud.

## Installation

1. Dans Gladys, ouvrez **Intégrations**, puis le store des intégrations externes.
2. Cherchez **OhmConnect** et cliquez sur **Installer**.
3. Attendez que le conteneur démarre : l’intégration apparaît dans la liste.

## Configuration

Ouvrez l’onglet **Configuration** et saisissez votre **identifiant OhmConnect** (dans les réglages de votre compte OhmConnect, dans le lien de vérification d’OhmHour, comme dans la [documentation Home Assistant](https://www.home-assistant.io/integrations/ohmconnect/)). Vous pouvez changer l’intervalle de rafraîchissement (5 minutes par défaut, 1 minute minimum). **Tester la connexion** vérifie l’identifiant.

## Utilisation

L’appareil **OhmHour** a une caractéristique en lecture seule : 1 pendant une OhmHour, 0 sinon. Ajoutez-le à un tableau de bord ou utilisez-le dans vos scènes.

## Scènes et tableaux de bord

- **Déclencheurs** : _OhmHour commencée_ et _OhmHour terminée_, avec l’heure en variable.
- **Action** : _Vérifier l’OhmHour maintenant_ lit OhmConnect et renvoie si une OhmHour est active (`active`).
- **Widget** : _État de l’OhmHour_ affiche l’indicateur en direct et un bouton de rafraîchissement.

## Aide

Une question ou un problème ? Posez-la sur le [forum de la communauté Gladys](https://community.gladysassistant.com) ou ouvrez une issue sur le [dépôt GitHub](https://github.com/gboulvin/gladys-ohmconnect/issues).
