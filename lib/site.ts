const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const configuredUrl = process.env.SITE_URL || (productionHost && 'https://christovel-dev-web.vercel.app');

export const siteUrl = configuredUrl ? new URL(configuredUrl) : undefined;
