import rss from '@astrojs/rss';
import type { APIContext } from 'astro';

export function GET(context: APIContext): Promise<Response> {
	return rss({
		title: 'Rockets Are Nostalgic Releases',
		description:
			'Release dispatches for RAN Booster and Series 0200 open-source WordPress plugins.',
		site: context.site ?? 'https://rocketsarenostalgic.com',
		items: [
			{
				title: 'rocketsarenostalgic.com Wave 0 Foundation',
				description:
					'Initial static Astro 7 foundation for Rockets Are Nostalgic, introducing the RAN Booster flagship plate, Series 0200 plugin catalogue, security and support pages, and release RSS feed.',
				pubDate: new Date('2026-12-30T00:00:00Z'),
				link: 'https://rocketsarenostalgic.com/',
			},
		],
	});
}
