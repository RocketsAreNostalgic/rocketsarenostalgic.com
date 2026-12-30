export interface ProductVolume {
	readonly volume:
		'0100-01' | '0200-01' | '0200-02' | '0200-03' | '0200-04' | '0200-05' | '0200-06';
	readonly series: '0100' | '0200';
	readonly name: string;
	readonly slug: string;
	readonly summary: string;
	readonly repoUrl: string;
	readonly status: string;
	readonly category: string;
}

export const FLAGSHIP_BOOSTER: ProductVolume = {
	volume: '0100-01',
	series: '0100',
	name: 'RAN Booster',
	slug: 'ran-booster',
	summary:
		'Deploy WordPress plugins and themes directly from Git repositories you control. No middleman. No relay.',
	repoUrl: 'https://github.com/RocketsAreNostalgic/ran-booster',
	status: 'Public Beta',
	category: 'Git Deployment',
};

export const SERIES_0200_PLUGINS: readonly ProductVolume[] = [
	{
		volume: '0200-01',
		series: '0200',
		name: 'RAN Duplicate Detector',
		slug: 'duplicate-detector',
		summary:
			'Checks a post or page title against existing published content before an editor publishes an accidental duplicate.',
		repoUrl: 'https://github.com/RocketsAreNostalgic/ran-duplicate-detector',
		status: 'WordPress.org Submission Track',
		category: 'Editorial',
	},
	{
		volume: '0200-02',
		series: '0200',
		name: 'RAN Enhanced Cover',
		slug: 'enhanced-cover',
		summary:
			'An accessible Cover-style WordPress block with background video, poster fallbacks, and visitor-controlled motion.',
		repoUrl: 'https://github.com/RocketsAreNostalgic/ran-enhanced-cover',
		status: 'WordPress.org Submission Track',
		category: 'Block Editor',
	},
	{
		volume: '0200-03',
		series: '0200',
		name: 'RAN Shop Teaser for Ecwid',
		slug: 'shop-teaser-for-ecwid',
		summary: 'Displays selected products from your Ecwid store on any WordPress page or post.',
		repoUrl: 'https://github.com/RocketsAreNostalgic/ran-shop-teaser-for-ecwid',
		status: 'WordPress.org Submission Track',
		category: 'Commerce',
	},
	{
		volume: '0200-04',
		series: '0200',
		name: 'RAN EmailOctopus for Jetpack Forms',
		slug: 'emailoctopus-jetpack-forms',
		summary: 'Adds direct EmailOctopus mailing-list signup support to your Jetpack forms.',
		repoUrl: 'https://github.com/RocketsAreNostalgic/ran-emailoctopus-for-jetpack-forms',
		status: 'WordPress.org Submission Track',
		category: 'Jetpack Forms',
	},
	{
		volume: '0200-05',
		series: '0200',
		name: 'RAN Turnstile for Jetpack Forms',
		slug: 'turnstile-for-jetpack-forms',
		summary: 'Site-wide Cloudflare Turnstile spam protection built cleanly for Jetpack forms.',
		repoUrl: 'https://github.com/RocketsAreNostalgic/ran-turnstile-for-jetpack-forms',
		status: 'WordPress.org Submission Track',
		category: 'Jetpack Forms',
	},
	{
		volume: '0200-06',
		series: '0200',
		name: 'RAN Author Signature',
		slug: 'author-signature',
		summary: "Ends a WordPress post with the author's own sign-off and handwritten signature.",
		repoUrl: 'https://github.com/RocketsAreNostalgic/ran-author-signature',
		status: 'WordPress.org Submission Track',
		category: 'Editorial',
	},
];

export interface SharedLibrary {
	readonly name: string;
	readonly repoUrl: string;
	readonly role: string;
}

export const SHARED_INFRASTRUCTURE: readonly SharedLibrary[] = [
	{
		name: 'ran-wp-release-updater',
		repoUrl: 'https://github.com/RocketsAreNostalgic/ran-wp-release-updater',
		role: 'Immutable release updates through WordPress Core.',
	},
	{
		name: 'ran-wp-branch-updater',
		repoUrl: 'https://github.com/RocketsAreNostalgic/ran-wp-branch-updater',
		role: 'Provider-neutral explicit branch deployment for WordPress.',
	},
	{
		name: 'ran-updater-support',
		repoUrl: 'https://github.com/RocketsAreNostalgic/ran-updater-support',
		role: 'Shared contracts, archive custody, and verification primitives.',
	},
	{
		name: 'ran-admin-shell',
		repoUrl: 'https://github.com/RocketsAreNostalgic/ran-admin-shell',
		role: 'Build-time shared admin-shell chrome for RAN WordPress plugins.',
	},
	{
		name: 'ran-wp-ui-static',
		repoUrl: 'https://github.com/RocketsAreNostalgic/ran-wp-ui-static',
		role: 'Static CSS extraction from @wordpress/ui for server-rendered admin views.',
	},
];
