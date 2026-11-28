import { defineConfig } from 'astro/config';

const isGitHubPages = process.env.GITHUB_ACTIONS === 'true';

export default defineConfig({
  output: 'static',
  base: isGitHubPages ? '/Usersoft.wiki.com' : '/',
  trailingSlash: 'always'
});