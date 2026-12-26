/** @type {import('next').NextConfig} */
const nextConfig = {
	output: "export",
	reactStrictMode: true,
	distDir: "build",
	// without this the server loads mui twice, and part of the page loses the theme
	bundlePagesRouterDependencies: true,
	// stops `next dev` from adding an AGENTS.md to the repo
	agentRules: false,
	experimental: { agentUpgrade: false },
};

module.exports = nextConfig;
