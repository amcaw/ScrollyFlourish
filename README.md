# ScrollyFlourish

Un modèle minimal pour créer des articles de **scrollytelling** combinant du texte
défilant à gauche et une visualisation [Flourish](https://flourish.studio/)
interactive à droite. Construit avec [SvelteKit](https://kit.svelte.dev/).

Au fur et à mesure que le lecteur fait défiler les panneaux de texte, la
visualisation Flourish avance automatiquement vers la diapositive correspondante.

---

## Démarrer le projet

Installer les dépendances puis lancer le serveur de développement :

```bash
npm install
npm run dev
```

Ouvrir ensuite [http://localhost:5173](http://localhost:5173) dans le navigateur.

Pour générer la version finale (statique) à publier :

```bash
npm run build
```

---

## Structure du projet

Un seul fichier est à modifier pour créer votre propre histoire :

```
src/
├── routes/
│   └── +page.svelte      ← VOTRE article (texte + appel au composant) — c'est ici que tout se passe
└── lib/
    └── Scrolly.svelte    ← le composant scrollytelling — NE PAS MODIFIER
```

Le fichier [`src/app.css`](src/app.css) peut éventuellement être modifié pour
personnaliser l'apparence générale (police, couleurs, largeur de colonne) —
voir la section [Personnaliser l'apparence](#personnaliser-lapparence) plus bas.

Les autres fichiers (`app.html`, `+layout.svelte`, configs) sont la plomberie
SvelteKit et n'ont pas besoin d'être touchés.

---

## Ce qu'il faut modifier

Tout se passe dans [`src/routes/+page.svelte`](src/routes/+page.svelte).

### 1. L'identifiant Flourish

Récupérez l'**ID** de votre story Flourish depuis l'URL de partage Flourish
(par exemple, dans `https://public.flourish.studio/story/3279466/`, l'ID est
`3279466`).

```js
const FlourishID = 3279466; // ← remplacez par votre propre ID
```

### 2. Les étapes (steps)

Chaque chaîne de caractères du tableau `Steps` correspond à un panneau de texte.
**L'ordre des panneaux doit correspondre à l'ordre des diapositives de votre
story Flourish** (1ʳᵉ chaîne = 1ʳᵉ diapositive, etc.).

```js
const Steps = [
    "Texte du premier panneau.",
    "Texte du <mark>deuxième</mark> panneau, avec mise en évidence.",
    "Texte du troisième panneau."
];
```

Vous pouvez utiliser du **HTML** dans chaque chaîne :

- `<mark>...</mark>` pour surligner
- `<strong>...</strong>` pour mettre en gras
- `<em>...</em>` pour mettre en italique
- `<a href="...">...</a>` pour ajouter un lien
- `<span class='highlight-red'>...</span>` pour un surlignage rouge (classe
  définie dans `src/app.css`, ajoutez-y vos propres classes)

Si le nombre de panneaux ne correspond pas au nombre de diapositives de la
story, un avertissement s'affiche dans la console du navigateur pendant le
développement (`npm run dev`).

#### Étapes avancées : les snippets Svelte

Pour un contenu plus riche (image, composant, mise en page), une étape peut être
un *snippet* Svelte plutôt qu'une chaîne. Les deux formes se mélangent :

```svelte
{#snippet etapeImage()}
    <p>Une étape avec une image :</p>
    <img src="{base}/burger_2.png" alt="Burger" />
{/snippet}

<Scrolly flourishID={FlourishID} steps={["Première étape.", etapeImage, "Troisième étape."]} />
```

⚠️ Attention aux apostrophes dans les chaînes en `'simple quote'` :
écrivez `"Aujourd'hui"` (guillemets doubles) plutôt que `'Aujourd\'hui'`.

### 3. Le texte autour de la partie interactive

Le contenu éditorial avant et après la section scrollytelling se modifie
directement dans le HTML de la page :

```svelte
<div class="article">
    <h2>Votre titre</h2>
    <p>Votre paragraphe d'introduction.</p>
</div>

<Scrolly flourishID={FlourishID} steps={Steps} />

<div class="article">
    <h2>La suite</h2>
    <p>Texte qui apparaît après la section interactive.</p>
</div>
```

Vous pouvez ajouter autant de blocs `<div class="article">` que vous voulez,
avant ou après le composant `<Scrolly>`.

### 4. Options du composant

| Option        | Défaut                     | Rôle                                                                 |
| ------------- | -------------------------- | -------------------------------------------------------------------- |
| `flourishID`  | `3279466`                  | ID de la story Flourish                                              |
| `steps`       | trois étapes d'exemple     | panneaux de texte (chaînes HTML ou snippets)                         |
| `title`       | `"Visualisation Flourish"` | titre de l'iframe, lu par les lecteurs d'écran : décrivez le graphique |
| `interactive` | `false`                    | sur ordinateur, active la souris sur le graphique (infobulles, zoom) |

Avec `interactive`, attention aux cartes : la molette peut zoomer la carte au
lieu de faire défiler la page. Sur mobile, le graphique reste toujours non
interactif, car le texte passe par-dessus.

---

## Exemple complet

```svelte
<script lang="ts">
    import Scrolly from '$lib/Scrolly.svelte';

    const FlourishID = 3279466;

    const Steps = [
        "En 1950, les émissions mondiales de <mark>CO₂</mark> atteignaient environ 6 milliards de tonnes par an.",
        "Dans les années 1980, ce chiffre avait <mark>triplé</mark>, dépassant les 19 milliards de tonnes annuelles.",
        "Aujourd'hui, nous émettons plus de <mark>36 milliards de tonnes</mark> de CO₂ chaque année."
    ];
</script>

<div class="article">
    <h2>Un exemple de scrollytelling avec Flourish</h2>
    <p>Introduction à l'article…</p>
</div>

<Scrolly flourishID={FlourishID} steps={Steps} />

<div class="article">
    <h2>La suite</h2>
    <p>Suite de l'article…</p>
</div>
```

---

## Pages de démonstration

Deux pages permettent de tester le composant sans toucher à l'article :

- **`/demo`** : saisissez l'ID de n'importe quelle story Flourish publique et
  cliquez sur « Load » pour la prévisualiser dans le composant scrollytelling.
- **`/examples`** : une sélection de stories Flourish (line chart, carte,
  waffle chart, globe 3D…) à parcourir via des boutons.

Ces pages utilisent les étapes par défaut du composant ; elles servent uniquement
à vérifier le rendu d'une story avant de l'intégrer dans votre article.

### La page `/exemple`

[`src/routes/exemple/+page.svelte`](src/routes/exemple/+page.svelte) présente
trois histoires complètes, avec des étapes rédigées en français et des
**données entièrement fictives**. Les trois visualisations existent déjà dans
Flourish ; il reste à créer une story pour chacune (Flourish → *New story*),
avec une diapositive par étape, dans l'ordre ci-dessous, puis à copier l'ID de
la story dans le champ `storyID` correspondant. Tant que `storyID` vaut `null`,
la page affiche un encadré à la place du scrollytelling.

**1. Course de barres** — [visualisation 31185093](https://app.flourish.studio/visualisation/31185093/edit)

| Diapo | Réglage à capturer                                             |
| ----- | -------------------------------------------------------------- |
| 1     | Timeline sur 1980                                              |
| 2     | Timeline sur 2000                                              |
| 3     | Timeline sur 2010                                              |
| 4     | Timeline sur 2014, *No. bars* = 5 (zoom sur le haut du classement) |
| 5     | Timeline sur 2025, *No. bars* = 10                             |

**2. Carte de flux** — [visualisation 31185094](https://app.flourish.studio/visualisation/31185094/edit)

| Diapo | Réglage à capturer                                              |
| ----- | --------------------------------------------------------------- |
| 1     | Tous les flux, vue Europe                                       |
| 2     | Filtre « Est → Ouest »                                          |
| 3     | Filtre « Sud → Nord »                                           |
| 4     | Filtre « Vers Bruxelles », carte recadrée sur le Benelux        |
| 5     | Filtre « Retours & retraites », vue Europe                      |

**3. Nuage de points animé** — [visualisation 31185095](https://app.flourish.studio/visualisation/31185095/edit)

| Diapo | Réglage à capturer                                              |
| ----- | --------------------------------------------------------------- |
| 1     | Curseur sur 1980                                                |
| 2     | Curseur sur 2000, Asie mise en évidence                         |
| 3     | Curseur sur 2025, Afrique mise en évidence                      |
| 4     | Curseur sur 2025, aucune mise en évidence                       |
| 5     | Curseur sur 2025, Vietnam mis en évidence avec son étiquette    |

---

## Personnaliser l'apparence

Les styles globaux de l'article (police, couleurs, largeur de colonne, etc.) se
trouvent dans [`src/app.css`](src/app.css). Les variables CSS principales sont
définies tout en haut :

```css
:root {
    --color-bg:        #FFFFFF;
    --color-text:      #000000;
    --color-accent:    #F3C14D;
    --font-body:       'Montserrat', sans-serif;
    --article-width:   620px;
}
```

Les styles propres au composant scrollytelling (panneaux, fond figé) sont dans
[`src/lib/Scrolly.svelte`](src/lib/Scrolly.svelte) à l'intérieur de la balise
`<style>`.

---

## Comment ça marche (pour les curieux)

Le composant [`Scrolly.svelte`](src/lib/Scrolly.svelte) utilise un
[`IntersectionObserver`](https://developer.mozilla.org/fr/docs/Web/API/Intersection_Observer_API)
pour détecter quel panneau de texte croise la ligne du milieu de l'écran.
L'index de ce panneau est ensuite injecté dans l'URL de l'iframe Flourish
(`#slide-N`), ce qui fait avancer la story vers la bonne diapositive.

Ce changement d'ancre passe par `location.replace()` : il remplace l'entrée de
l'historique au lieu d'en ajouter une, si bien que le bouton « retour » du
navigateur quitte la page directement au lieu de remonter les diapositives une
à une.

---

## Inspirations

- [Kontinentalist – So you want to code a data story](https://www.linkedin.com/pulse/so-you-want-code-data-story-kontinentalist/)
- [newline.co – Better Data Visualizations with Svelte](https://www.newline.co/courses/better-data-visualizations-with-svelte)
- [jsonkao/svelte-scrollama](https://github.com/jsonkao/svelte-scrollama)
