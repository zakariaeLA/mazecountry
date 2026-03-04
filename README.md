# MazeCountries

MazeCountries est un jeu de labyrinthe interactif développé avec React. Le joueur sélectionne un pays cible parmi une liste mondiale, puis navigue dans un labyrinthe généré aléatoirement pour trouver la porte correspondant à ce pays  tout en évitant les mauvaises portes qui déclenchent des pénalités de plus en plus vicieuses.

---

## Lancer le projet en local

npm install && npm run dev

---

## Fonctionnalités détaillées

### Sélection du pays

- La liste des pays est chargée depuis l'API [RestCountries](https://restcountries.com).
- **Recherche en temps réel** par nom de pays.
- **Filtrage par région** : Afrique, Amériques, Asie, Europe, Océanie.
- **Tri** : ordre alphabétique ascendant ou descendant.
- Chaque carte pays affiche le **drapeau**, le **nom**, la **région**, la **population** et la **superficie**.

---

### Labyrinthe

- Le labyrinthe est **généré aléatoirement** à chaque partie (algorithme de backtracking récursif) sur une grille de **15  15 cellules**.
- Le joueur démarre **en haut à gauche** et doit explorer le labyrinthe pour trouver la bonne porte.
- Les **portes sont placées dans les culs-de-sac** du labyrinthe, ce qui les rend naturellement difficiles à atteindre.
- Chaque porte cache le **drapeau** du pays correspondant. Entrer dans une porte en appuyant sur **Entrée** valide le choix.
- Un **son de cloche** retentit lorsque le joueur s'approche d'une porte.

#### Contrôles

| Touche | Action |
|---|---|
| `Flèches` ou `W A S D` | Déplacer le joueur |
| `Entrée` | Entrer dans la porte devant soi |
| `Échap` | Revenir à la sélection |

---

### Système de pénalités

Chaque mauvaise porte ouverte déclenche **une pénalité aléatoire**. Plus les erreurs s'accumulent, plus les effets deviennent chaotiques.

#### Effets permanents (s'accumulent au fil des erreurs)

| Effet | Description |
|---|---|
|  **Vision trouble** | Ajoute un flou progressif sur le labyrinthe (+2 px par erreur) |
|  **Orientation désactivée** | Fait pivoter le labyrinthe progressivement (+4° par erreur) |
|  **Gauche = Droite** | Inverse les touches gauche et droite |
|  **Haut = Bas** | Inverse les touches haut et bas |
|  **Super Zoom** | Zoome excessivement sur le labyrinthe |

#### Effets canulars (temporaires, pour l'humour)

| Effet | Description |
|---|---|
|  **Autodestruction imminente** | Faux compte à rebours explosif |
|  **Fausse victoire** | Simule une victoire... avant de cruellement démentir |
|  **Panne de courant** | Plonge le labyrinthe dans le noir complet |
|  **Sauvegarde corrompue** | Annonce un faux retour au début |
|  **Téléportation des portes** | Redistribue aléatoirement les pays sur toutes les portes restantes |

Le labyrinthe **tremble** (animation de shake) à chaque erreur, accompagné d'un **son de pénalité**.

---

### Effets sonores

Tous les sons sont synthétisés en temps réel via la **Web Audio API** .

| Son | Déclencheur |
|---|---|
|  **Pas** | Le joueur se déplace dans une cellule libre |
|  **Mur** | Le joueur tente de traverser un mur |
|  **Porte proche** | Le joueur entre dans la cellule d'une porte |
|  **Mauvaise porte** | Le joueur choisit un pays incorrect |
|  **Bonne porte** | Le joueur trouve le bon pays |
|  **Pénalité** | Son grave qui accompagne le shake screen |

Un bouton **mute** permet de couper tous les sons à tout moment pendant la partie.

---

### Écran de victoire

À la découverte de la bonne porte, l'écran de victoire affiche :

- Le **drapeau** et le **nom** du pays trouvé.
- Sa **région**, sa **population** et sa **superficie**.
- Le **temps total** écoulé depuis le début de la partie.
- Le **nombre d'erreurs** commises.
- Un message **"Partie parfaite "** si aucune erreur n'a été faite.
- Un bouton **Rejouer** pour recommencer avec un nouveau pays.
