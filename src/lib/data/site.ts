export const GITHUB_URL = 'https://github.com/RevanandaXD/kanaOS';
export const VERSION = 'v1.2.1';

export const navLinks = [
	{ label: 'Features', href: '#features' },
	{ label: 'Showcase', href: '#showcase' },
	{ label: 'Quick start', href: '#quickstart' },
	{ label: 'Found Bug?', href: 'https://github.com/RevanandaXD/kanaOS/issues' },
	{ label: 'All Version', href: 'https://github.com/RevanandaXD/kanaOS/releases' }
];

export const heroMeta = ['GPL-3.0', 'SvelteKit + Go', 'Single container', '5s refresh'];

export type Feature = {
	icon: string;
	title: string;
	body: string;
};

export const features: Feature[] = [
	{
		icon: 'container',
		title: 'Real-time Docker',
		body: 'Container states, health checks, and live stats refresh every five seconds — no page reloads, no polling noise.'
	},
	{
		icon: 'cpu',
		title: 'System insights',
		body: 'OS, hostname, kernel, uptime, CPU, memory, and disk utilization gathered into one calm, glanceable view.'
	},
	{
		icon: 'widgets',
		title: 'Quiet widgets',
		body: 'A clock, calendar, and weather card that feel at home on your wallpaper instead of competing with it.'
	},
	{
		icon: 'palette',
		title: 'Light & dark',
		body: 'Two thoughtfully balanced themes, custom wallpapers, and preferences that stay saved in your browser.'
	},
	{
		icon: 'bolt',
		title: 'One container',
		body: 'SvelteKit and a lightweight Go API ship together in a single image on a single port. One compose, done.'
	},
	{
		icon: 'shield',
		title: 'Private by default',
		body: 'Fully self-hosted and telemetry-free, with the Docker socket mounted read-only. Your homelab stays yours.'
	}
];

export type DemoContainer = {
	name: string;
	image: string;
	state: 'running' | 'starting' | 'exited';
	health?: 'healthy' | 'starting' | 'unhealthy';
	port: string;
	icon: string;
};

export const demoContainers: DemoContainer[] = [
	{ name: 'traefik', image: 'traefik:v3.1', state: 'running', health: 'healthy', port: '443', icon: 'globe' },
	{ name: 'postgres', image: 'postgres:16-alpine', state: 'running', health: 'healthy', port: '5432', icon: 'database' },
	{ name: 'immich', image: 'ghcr.io/immich-app/immich', state: 'starting', health: 'starting', port: '2283', icon: 'image' },
	{ name: 'jellyfin', image: 'jellyfin/jellyfin', state: 'running', health: 'healthy', port: '8096', icon: 'play' }
];

export const quickStartSteps = [
	{
		title: 'Grab the compose file',
		body: 'Clone the repository or copy the snippet on the right into a new compose.yaml.'
	},
	{
		title: 'Bring it up',
		body: 'Run docker compose up -d. The image pulls from GitHub Container Registry.'
	},
	{
		title: 'Open the dashboard',
		body: 'Visit http://localhost:3000 and let kanaOS settle into your homelab.'
	}
];

export const footerGroups = [
	{
		title: 'Product',
		links: [
			{ label: 'Features', href: '#features' },
			{ label: 'Showcase', href: '#showcase' },
			{ label: 'Components', href: '#components' },
			{ label: 'Quick start', href: '#quickstart' }
		]
	},
	{
		title: 'Resources',
		links: [
			{ label: 'Documentation', href: `${GITHUB_URL}/blob/main/README.md` },
			{ label: 'API reference', href: `${GITHUB_URL}/blob/main/README.md#api-endpoints` },
			{ label: 'Releases', href: `${GITHUB_URL}/releases` },
			{ label: 'License', href: `${GITHUB_URL}/blob/main/LICENSE` }
		]
	},
	{
		title: 'Community',
		links: [
			{ label: 'GitHub', href: GITHUB_URL },
			{ label: 'Issues', href: `${GITHUB_URL}/issues` },
			{ label: 'Contributing', href: `${GITHUB_URL}/blob/main/README.md#contributing` },
			{ label: 'Container image', href: 'https://github.com/RevanandaXD/kanaOS/pkgs/container/kanaos' }
		]
	}
];
