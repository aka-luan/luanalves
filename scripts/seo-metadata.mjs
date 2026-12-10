import { getInsightPath, publishedInsights } from '../src/data/insights.ts';
import { portfolioProjects } from '../src/data/site.ts';

const siteRefreshDate = new Date('2026-06-05T00:00:00-03:00');
const verticalPagesDate = new Date('2026-08-23T00:00:00-03:00');
const newSearchPagesDate = new Date('2026-11-11T00:00:00-03:00');
const forwhenCaseDate = new Date('2026-11-01T00:00:00-03:00');
const serviceHubUpdateDate = new Date('2026-11-28T00:00:00-03:00');
const belemServiceUpdateDate = new Date('2026-12-10T00:00:00-03:00');

const staticRouteDates = new Map([
  ['/', siteRefreshDate],
  ['/criacao-de-sites/', serviceHubUpdateDate],
  ['/sobre/', siteRefreshDate],
  ['/site-institucional/', siteRefreshDate],
  ['/landing-page/', siteRefreshDate],
  ['/blog-profissional/', siteRefreshDate],
  ['/criacao-de-sites-belem/', belemServiceUpdateDate],
  ['/criacao-de-sites-manaus/', newSearchPagesDate],
  ['/site-para-incorporadora/', verticalPagesDate],
  ['/site-para-construtora/', verticalPagesDate],
  ['/site-para-industria-de-madeira-engenheirada/', verticalPagesDate],
  ['/site-para-imobiliaria/', newSearchPagesDate],
  ['/site-para-medicos/', newSearchPagesDate],
  ['/portfolio/', forwhenCaseDate],
  ['/insights/', siteRefreshDate],
]);

const insightRouteDates = publishedInsights.map((post) => [
  getInsightPath(post),
  new Date(`${post.updatedIsoDate ?? post.isoDate}T00:00:00-03:00`),
]);

const portfolioRouteDates = portfolioProjects.map((project) => [
  `/portfolio/${project.slug}/`,
  project.slug === 'forwhen' ? forwhenCaseDate : siteRefreshDate,
]);

const routeDates = new Map([
  ...staticRouteDates,
  ...insightRouteDates,
  ...portfolioRouteDates,
]);

export const getSitemapLastmod = (url) => {
  const pathname = new URL(url).pathname;
  return routeDates.get(pathname) ?? siteRefreshDate;
};
