<script lang="ts">
	import Scrolly from '$lib/Scrolly.svelte';

	type Exemple = {
		titre: string;
		intro: string;
		storyID: number | null;
		visualisationID: number;
		title: string;
		steps: string[];
	};

	const exemples: Exemple[] = [
		{
			titre: '1. La course de barres',
			intro:
				"Dix pays, quarante-cinq ans, un classement qui bouge chaque année. Le modèle « Bar chart race » anime les barres et les drapeaux ; chaque étape du récit fige la course sur une année précise.",
			storyID: null,
			visualisationID: 31185093,
			title: "Course de barres : production fictive d'électricité verte de 10 pays européens, 1980-2025",
			steps: [
				"En 1980, l'<strong>Allemagne</strong> domine le classement avec près de 95 TWh. La <mark>Belgique</mark> n'est que 8e, avec à peine 52 TWh.",
				"Vingt ans plus tard, rien n'a bougé pour elle : en 2000, la <mark>Belgique</mark> a même reculé à la <span class='highlight-red'>9e place</span>, doublée par la Pologne.",
				"Puis tout s'accélère. En 2010, la <mark>Belgique</mark> a plus que doublé sa production et pointe déjà à la <strong>5e place</strong>.",
				"Zoom sur le haut du classement : en 2014, elle n'a plus qu'un pays devant elle, l'<strong>Allemagne</strong>.",
				"En 2021, la <mark>Belgique</mark> prend la tête. En 2025, elle atteint <strong>193 TWh</strong>, soit près de quatre fois son niveau de 1980."
			]
		},
		{
			titre: '2. La carte de flux',
			intro:
				"Une carte d'arcs relie les villes de départ et d'arrivée ; l'épaisseur des arcs dépend du nombre de personnes. Chaque étape filtre un type de flux ou recadre la carte.",
			storyID: null,
			visualisationID: 31185094,
			title: 'Carte des flux de migration fictifs entre villes européennes',
			steps: [
				"Chaque arc relie deux villes européennes. Plus il est épais, plus les départs sont nombreux. Au total, ces <strong>31 trajets</strong> représentent près de 550 000 personnes.",
				"Le flux principal va <mark>d'est en ouest</mark> : <strong>42 000 personnes</strong> partent de Varsovie vers Berlin, 38 000 de Bucarest vers Milan.",
				"Un deuxième mouvement remonte <span class='highlight-red'>du sud vers le nord</span> : de Lisbonne vers Paris, de Madrid vers Londres, d'Athènes vers Munich.",
				"Zoom sur <mark>Bruxelles</mark> : la ville attire des habitants de toute l'Europe, à commencer par <strong>26 000 Parisiens</strong>.",
				"Enfin, certains font le trajet inverse : retraités et expatriés de retour partent vers <strong>Lisbonne</strong>, <strong>Barcelone</strong> ou <strong>Madrid</strong>."
			]
		},
		{
			titre: '3. Le nuage de points animé',
			intro:
				"Façon Gapminder : chaque bulle est un pays, placé selon son revenu et son espérance de vie, avec une taille proportionnelle à sa population. Le curseur temporel fait voyager les bulles d'une étape à l'autre.",
			storyID: null,
			visualisationID: 31185095,
			title: 'Nuage de points animé : revenu par habitant et espérance de vie de 15 pays, 1980-2025',
			steps: [
				"En 1980, le monde est coupé en deux : en haut à droite, les pays riches où l'on vit plus de <strong>74 ans</strong> ; en bas à gauche, ceux où l'espérance de vie ne dépasse pas <span class='highlight-red'>56 ans</span>.",
				"En 2000, l'<mark>Asie</mark> a commencé sa course : le revenu par habitant de la Chine a été multiplié par <strong>près de cinq</strong>.",
				"Les pays d'<mark>Afrique</mark> progressent eux aussi, mais plus lentement. L'Éthiopie gagne pourtant <strong>27 ans</strong> d'espérance de vie en 45 ans.",
				"En 2025, toutes les bulles ont glissé vers le haut et vers la droite. Plus aucun pays ne passe sous la barre des <strong>70 ans</strong>.",
				"Zoom sur le <mark>Vietnam</mark> : parti de 900 dollars par habitant en 1980, il dépasse les <strong>23 000 dollars</strong> en 2025, soit 25 fois plus."
			]
		}
	];
</script>

<div class="article">
	<h1>Trois exemples de ce que Flourish sait faire</h1>
	<p class="intro">
		Trois histoires construites avec des <strong>données entièrement fictives</strong>, pour montrer
		trois modèles Flourish dans le composant scrollytelling : une course de barres, une carte de
		flux et un nuage de points animé.
	</p>
</div>

{#each exemples as exemple}
	<div class="article">
		<h2>{exemple.titre}</h2>
		<p>{exemple.intro}</p>
	</div>

	{#if exemple.storyID}
		<Scrolly flourishID={exemple.storyID} steps={exemple.steps} title={exemple.title} />
	{:else}
		<div class="article">
			<p class="a-creer">
				Story Flourish à créer à partir de la
				<a href="https://app.flourish.studio/visualisation/{exemple.visualisationID}/edit"
					>visualisation {exemple.visualisationID}</a
				>, avec {exemple.steps.length} diapositives (voir le README), puis à renseigner dans
				<code>storyID</code>.
			</p>
		</div>
	{/if}
{/each}

<div class="credits">
	<p>Toutes les données de cette page sont fictives.</p>
</div>

<style>
	.a-creer {
		border: 1px dashed var(--color-muted);
		border-radius: var(--radius);
		padding: 1rem;
		color: var(--color-muted);
	}
</style>
