import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import test from 'node:test';

const ROOT_DIR = process.cwd();
const SRC_DIR = join(ROOT_DIR, 'src');
const DIST_DIR = join(ROOT_DIR, 'dist');

const REQUIRED_DIST_FILES = [
	'index.html',
	'security/index.html',
	'support/index.html',
	'about/index.html',
	'releases.xml',
	'sitemap-index.xml',
	'robots.txt',
	'_headers',
	'favicon.svg',
];

// Built dynamically so this test file itself never trips local-path hygiene greps.
const FORBIDDEN_LOCAL_PATTERN = new RegExp(
	[
		'/' + 'Users/',
		'/' + 'home/',
		'file' + '://',
		't3-' + 'thread:',
		'Local' + '( |%20)Sites',
		'/private' + '/tmp',
		'/var' + '/folders',
		'\\.loc' + 'al([^A-Za-z0-9_-]|$)',
	].join('|')
);

const FORBIDDEN_EXTERNAL_DOMAINS = [
	'fonts.googleapis.com',
	'fonts.gstatic.com',
	'eocampaign1.com',
	'googletagmanager.com',
	'google-analytics.com',
];

const TEXT_EXTENSIONS = new Set([
	'.astro',
	'.css',
	'.html',
	'.js',
	'.json',
	'.md',
	'.mdx',
	'.mjs',
	'.svg',
	'.ts',
	'.txt',
	'.xml',
]);

function walkFiles(dir) {
	const results = [];
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		const fullPath = join(dir, entry.name);
		if (entry.isDirectory()) {
			results.push(...walkFiles(fullPath));
		} else if (entry.isFile()) {
			results.push(fullPath);
		}
	}
	return results;
}

function isTextFile(filePath) {
	const base = filePath.split('/').pop() ?? '';
	if (base === '_headers') {
		return true;
	}
	for (const ext of TEXT_EXTENSIONS) {
		if (filePath.endsWith(ext)) {
			return true;
		}
	}
	return false;
}

test('required built routes and static assets exist in dist/', () => {
	for (const relPath of REQUIRED_DIST_FILES) {
		const fullPath = join(DIST_DIR, relPath);
		const stats = statSync(fullPath);
		assert.equal(stats.isFile(), true, `Expected built file at dist/${relPath}`);
		assert.ok(stats.size > 0, `Expected non-empty built file at dist/${relPath}`);
	}
});

test('src/ and dist/ contain zero local-machine paths or private patterns', () => {
	const filesToScan = [...walkFiles(SRC_DIR), ...walkFiles(DIST_DIR)].filter(isTextFile);
	assert.ok(filesToScan.length > 0, 'Expected files to scan in src/ and dist/');

	for (const filePath of filesToScan) {
		const content = readFileSync(filePath, 'utf8');
		const match = content.match(FORBIDDEN_LOCAL_PATTERN);
		assert.equal(
			match,
			null,
			`Found forbidden local/private pattern "${match?.[0]}" in ${relative(ROOT_DIR, filePath)}`
		);
	}
});

test('dist/ HTML contains zero external font CDN or tracking script domains', () => {
	const htmlFiles = walkFiles(DIST_DIR).filter((filePath) => filePath.endsWith('.html'));
	assert.ok(htmlFiles.length > 0, 'Expected built HTML files in dist/');

	for (const filePath of htmlFiles) {
		const html = readFileSync(filePath, 'utf8');
		for (const domain of FORBIDDEN_EXTERNAL_DOMAINS) {
			assert.equal(
				html.includes(domain),
				false,
				`Found forbidden external domain "${domain}" in ${relative(ROOT_DIR, filePath)}`
			);
		}
	}
});

test('every built HTML page has lang="en", <title>, <main>, and skip link', () => {
	const htmlFiles = walkFiles(DIST_DIR).filter((filePath) => filePath.endsWith('.html'));
	assert.ok(htmlFiles.length >= 4, 'Expected at least 4 built HTML pages');

	for (const filePath of htmlFiles) {
		const relPath = relative(DIST_DIR, filePath);
		const html = readFileSync(filePath, 'utf8');

		assert.match(html, /<html\b[^>]*\blang="en"/i, `Missing lang="en" in dist/${relPath}`);
		assert.match(html, /<title>[^<]+<\/title>/i, `Missing <title> in dist/${relPath}`);
		assert.match(html, /<main\b/i, `Missing <main> landmark in dist/${relPath}`);
		assert.match(html, /class="ran-skip-link"/, `Missing ran-skip-link on dist/${relPath}`);
	}
});
