export type ActorCategory =
    | 'ecommerce'
    | 'b2b-lead-gen'
    | 'seo-geo'
    | 'rag-ai'
    | 'developer-ops'
    | 'research-news'
    | 'app-intelligence';

export interface VectorDataActorSpec {
    slug: string;
    toolName: string;
    title: string;
    description: string;
    category: ActorCategory;
    pricingSummary: string;
    exampleInput: Record<string, unknown>;
}

const RAW_CATALOG: Array<Omit<VectorDataActorSpec, 'toolName'>> = [
    {
        slug: 'shopify-app-churn-radar',
        title: 'Shopify App Store Review & Churn Intelligence Radar',
        description:
            'Extract Shopify App Store profiles, pricing tiers, and 1-5 star reviews with zero-LLM churn classification and competitor switch detection.',
        category: 'ecommerce',
        pricingSummary: 'app-profile $0.01, review-analyzed $0.004',
        exampleInput: { appSlugsOrUrls: ['klaviyo-email-marketing'], ratings: [1, 2], maxReviewsPerApp: 10 },
    },
    {
        slug: 'ecom-ai-shopping-auditor',
        title: 'E-Commerce AI Shopping Readiness (GEO), Schema & Pixel Auditor',
        description:
            'Audit D2C and Shopify storefronts for GPTBot/Perplexity/Claude access, llms.txt, Product JSON-LD completeness, pixels, and agency outreach hooks.',
        category: 'ecommerce',
        pricingSummary: 'store-audited $0.008',
        exampleInput: { storeUrls: ['https://www.allbirds.com'], checkProductPage: true },
    },
    {
        slug: 'b2b-email-deliverability-auditor',
        title: 'B2B Email Deliverability, SPF, DKIM & DMARC Auditor',
        description:
            'Pure-DNS bulk audit for MX email provider, RFC 7208 SPF lookup limits, DMARC policy, DKIM selectors, BIMI, MTA-STS, and spoofing risk.',
        category: 'b2b-lead-gen',
        pricingSummary: 'domain-audited $0.005',
        exampleInput: { domains: ['stripe.com', 'cloudflare.com'] },
    },
    {
        slug: 'ats-tech-hiring-radar',
        title: 'ATS Jobs & Tech Hiring Radar (Greenhouse, Lever, Ashby)',
        description:
            'Extract structured jobs from Greenhouse, Lever, and Ashby public JSON APIs enriched with 35+ B2B tech stack signals and salary ranges.',
        category: 'b2b-lead-gen',
        pricingSummary: 'job-extracted $0.0015',
        exampleInput: { companyBoards: ['linear', 'stripe'], maxJobsPerCompany: 10 },
    },
    {
        slug: 'wp-plugin-churn-radar',
        title: 'WordPress.org Plugin Churn, Support & Abandoned Risk Radar',
        description:
            'Extract WordPress.org plugin install/support resolution metrics, abandoned-plugin acquisition scores, and classified 1-5 star reviews.',
        category: 'ecommerce',
        pricingSummary: 'plugin-profile $0.005, review-analyzed $0.003',
        exampleInput: { pluginSlugs: ['woocommerce'], ratings: [1, 2], maxReviewsPerPlugin: 10 },
    },
    {
        slug: 'hn-buying-intent-radar',
        title: 'Hacker News Buying-Intent & Competitor Signal Radar',
        description:
            'Search real-time Hacker News stories and comments via Algolia API enriched with buying-intent tags and willingness-to-pay scores.',
        category: 'b2b-lead-gen',
        pricingSummary: 'signal-extracted $0.002',
        exampleInput: { keywords: ['Stripe alternative', 'Datadog'], daysBack: 30, maxHitsPerKeyword: 10 },
    },
    {
        slug: 'oss-package-risk-auditor',
        title: 'npm & PyPI Security, CVE & Maintenance Risk Auditor',
        description:
            'Audit npm and PyPI packages against official registries and Google OSV for CVEs, copyleft license risks, deprecation, and staleness.',
        category: 'developer-ops',
        pricingSummary: 'package-audited $0.003',
        exampleInput: { packages: ['npm:lodash@4.17.15', 'pypi:requests'] },
    },
    {
        slug: 'saas-status-outage-radar',
        title: 'SaaS Status Page, Outage & Incident Intelligence API',
        description:
            'Monitor live uptime, degraded components, 30-day incident counts, and reliability scores across 20 SaaS presets or custom Statuspage URLs.',
        category: 'developer-ops',
        pricingSummary: 'status-checked $0.004',
        exampleInput: { services: ['github', 'cloudflare', 'openai'], includeRecentIncidents: true },
    },
    {
        slug: 'website-tech-stack-contact-enricher',
        title: 'Website Tech Stack, Contact & Company Enricher API',
        description:
            'Enrich B2B domains with 30+ detected frontend/CMS/analytics/payment technologies, public emails, phones, socials, and hiring flags.',
        category: 'b2b-lead-gen',
        pricingSummary: 'domain-enriched $0.005',
        exampleInput: { urls: ['https://linear.app', 'https://stripe.com'], checkContactPage: true },
    },
    {
        slug: 'website-seo-geo-metadata-auditor',
        title: 'Website Technical SEO, GEO & Metadata Auditor API',
        description:
            'Audit webpage URLs for technical SEO and AI search GEO readiness: meta tags, canonicals, noindex, JSON-LD, robots.txt, sitemap, and llms.txt.',
        category: 'seo-geo',
        pricingSummary: 'page-audited $0.004',
        exampleInput: { urls: ['https://linear.app', 'https://vercel.com'], checkRobotsAndSitemap: true },
    },
    {
        slug: 'apple-app-store-reviews-scraper',
        title: 'Apple App Store Reviews, Ratings & Pain Scraper',
        description:
            'Extract iOS App Store app profiles and customer reviews via official iTunes Lookup & RSS JSON APIs with pain tags and sentiment.',
        category: 'app-intelligence',
        pricingSummary: 'app-profile $0.01, review-extracted $0.003',
        exampleInput: { appIdsOrUrls: ['389801252'], country: 'us', maxReviewsPerApp: 10 },
    },
    {
        slug: 'google-news-rss-scraper',
        title: 'Google News & Custom RSS/Atom Feed Scraper API',
        description:
            'Extract structured news headlines, sources, ISO timestamps, and plain-text snippets from Google News search RSS or custom RSS/Atom feeds.',
        category: 'research-news',
        pricingSummary: 'article-extracted $0.002',
        exampleInput: { queries: ['artificial intelligence'], language: 'en-US', country: 'US', maxItemsPerQuery: 10 },
    },
    {
        slug: 'shopify-products-store-scraper',
        title: 'Shopify Store Products, Pricing & Stock Scraper API',
        description:
            'Extract Shopify storefront product catalogs via /products.json with min/max variant pricing, discount percentages, and live stock status.',
        category: 'ecommerce',
        pricingSummary: 'product-extracted $0.001',
        exampleInput: { storeUrls: ['https://www.allbirds.com'], maxProductsPerStore: 10 },
    },
    {
        slug: 'podcast-directory-lead-scraper',
        title: 'Podcast Directory & RSS Host Lead Scraper',
        description:
            'Discover active podcasts by niche and parse live RSS XML feeds to extract verified host contact emails, websites, and episode counts.',
        category: 'b2b-lead-gen',
        pricingSummary: 'podcast-extracted $0.005',
        exampleInput: { searchTerms: ['b2b saas'], country: 'us', maxPodcastsPerTerm: 10 },
    },
    {
        slug: 'website-to-llm-markdown-crawler',
        title: 'Website to LLM Markdown Crawler & RAG Extractor',
        description:
            'Convert public webpages or XML sitemaps into clean RAG-ready Markdown with token estimates and SHA-256 content hashes.',
        category: 'rag-ai',
        pricingSummary: 'page-converted $0.002',
        exampleInput: { startUrls: ['https://example.com'], discoverSitemap: false, maxPages: 5 },
    },
    {
        slug: 'pdf-text-markdown-extractor',
        title: 'PDF to Markdown & Text Extractor API',
        description:
            'Extract clean Markdown, page counts, document metadata, token estimates, and SHA-256 hashes from public PDF URLs with zero native binaries.',
        category: 'rag-ai',
        pricingSummary: 'pdf-extracted $0.005',
        exampleInput: {
            pdfUrls: ['https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'],
            maxPagesPerPdf: 20,
        },
    },
    {
        slug: 'google-play-app-scraper',
        title: 'Google Play Store App & Reviews Scraper',
        description:
            'Extract Android app metadata and embedded customer reviews from Google Play pages enriched with deterministic pain tags and sentiment.',
        category: 'app-intelligence',
        pricingSummary: 'app-profile $0.005, review-extracted $0.001',
        exampleInput: { appIdsOrUrls: ['com.whatsapp'], language: 'en', country: 'us', maxReviewsPerApp: 10 },
    },
    {
        slug: 'website-contact-email-extractor',
        title: 'Website Contact Email, Phone & Social Extractor',
        description:
            'Extract B2B contact emails bucketed into sales/support/press/hr, phone numbers, and social profiles from homepages and /contact subpages.',
        category: 'b2b-lead-gen',
        pricingSummary: 'domain-extracted $0.004',
        exampleInput: { urls: ['https://stripe.com'], maxPagesPerDomain: 3 },
    },
    {
        slug: 'youtube-channel-rss-monitor',
        title: 'YouTube Channel RSS & Video Monitor API',
        description:
            'Monitor YouTube channels by UC ID or @handle via official Atom XML feeds for new videos, views, likes, thumbnails, and timestamps.',
        category: 'research-news',
        pricingSummary: 'channel-checked $0.004, video-extracted $0.001',
        exampleInput: { channels: ['UC_x5XG1OV2P6uZZ5FSM9Ttw'], maxVideosPerChannel: 10 },
    },
    {
        slug: 'sitemap-url-extractor',
        title: 'XML Sitemap & Index URL Extractor API',
        description:
            'Discover robots.txt Sitemap directives and expand nested <sitemapindex> XML feeds with regex filters and lastmod/priority metadata.',
        category: 'seo-geo',
        pricingSummary: 'sitemap-extracted $0.004',
        exampleInput: { targets: ['https://vercel.com'], maxUrlsPerTarget: 100 },
    },
    {
        slug: 'remote-jobs-aggregator-scraper',
        title: 'Remote Jobs Aggregator Scraper API',
        description:
            'Search fresh remote tech jobs across Remotive and Arbeitnow public JSON APIs with company, location, tags, and publish dates.',
        category: 'b2b-lead-gen',
        pricingSummary: 'job-extracted $0.001',
        exampleInput: { queries: ['typescript', 'python'], maxJobsPerQuery: 10 },
    },
    {
        slug: 'github-repo-lead-scraper',
        title: 'GitHub Repository & Developer Lead Scraper API',
        description:
            'Search GitHub repositories via official REST API to extract stars, forks, language, license, topics, owner type, and homepage URLs.',
        category: 'developer-ops',
        pricingSummary: 'repo-extracted $0.002',
        exampleInput: { queries: ['apify mcp', 'ai agent typescript'], maxReposPerQuery: 10 },
    },
    {
        slug: 'sec-edgar-filings-scraper',
        title: 'SEC EDGAR Filings & Company Submissions API',
        description:
            'Look up US public company CIKs and recent 10-K, 10-Q, and 8-K filings with direct SEC document URLs via official data.sec.gov APIs.',
        category: 'research-news',
        pricingSummary: 'filing-extracted $0.003',
        exampleInput: { tickers: ['AAPL', 'MSFT'], formTypes: ['10-K', '10-Q'], maxFilingsPerTicker: 5 },
    },
    {
        slug: 'arxiv-research-paper-scraper',
        title: 'arXiv Research Papers, Abstracts & PDF Scraper API',
        description:
            'Search and extract arXiv preprints via official Atom API including headlines, clean abstracts, authors, categories, and PDF links.',
        category: 'research-news',
        pricingSummary: 'paper-extracted $0.002',
        exampleInput: { queries: ['cat:cs.AI', 'ti:LLM agent'], maxPapersPerQuery: 10 },
    },
    {
        slug: 'wikipedia-rag-knowledge-scraper',
        title: 'Wikipedia RAG Knowledge & Article Chunks Scraper',
        description:
            'Extract clean Wikipedia summaries, plaintext bodies, RAG-ready text chunks, categories, word counts, and canonical metadata.',
        category: 'rag-ai',
        pricingSummary: 'article-extracted $0.003',
        exampleInput: { targets: ['Model Context Protocol', 'Retrieval-augmented generation'], chunkSizeChars: 1200 },
    },
    {
        slug: 'y-combinator-companies-scraper',
        title: 'Y Combinator Companies Directory Scraper API',
        description:
            'Search Y Combinator startups by keyword, batch, or industry with founder metadata, team size, tags, hiring status, and website URLs.',
        category: 'b2b-lead-gen',
        pricingSummary: 'company-extracted $0.001',
        exampleInput: { queries: ['AI', 'developer tools'], maxCompaniesPerQuery: 10 },
    },
    {
        slug: 'product-hunt-launches-scraper',
        title: 'Product Hunt Launches & Maker Feed Scraper API',
        description:
            'Extract recent Product Hunt launches from official Atom feeds filtered by keyword with maker names, launch links, and timestamps.',
        category: 'b2b-lead-gen',
        pricingSummary: 'launch-extracted $0.002',
        exampleInput: { keywords: ['AI', 'app'], maxLaunchesPerKeyword: 10 },
    },
    {
        slug: 'domain-whois-rdap-ssl-auditor',
        title: 'Domain WHOIS/RDAP, DNS & SSL Auditor API',
        description:
            'Inspect domain registrar, registration/expiration dates, DoH A/NS/MX/TXT DNS records, and live TLS 443 certificate issuer/expiry.',
        category: 'seo-geo',
        pricingSummary: 'domain-audited $0.004',
        exampleInput: { domains: ['stripe.com', 'github.com'] },
    },
    {
        slug: 'wayback-machine-archive-scraper',
        title: 'Wayback Machine CDX Archive & Snapshot Scraper',
        description:
            'Query Internet Archive Wayback Machine CDX API for historical URL snapshots, HTTP status codes, MIME types, digests, and archive links.',
        category: 'seo-geo',
        pricingSummary: 'snapshot-extracted $0.001',
        exampleInput: { urls: ['stripe.com'], maxSnapshotsPerUrl: 10, statusCodeFilter: '200' },
    },
    {
        slug: 'pubmed-biomedical-papers-scraper',
        title: 'PubMed Biomedical & Clinical Papers Scraper API',
        description:
            'Search NCBI PubMed via official E-Utilities APIs to extract biomedical paper headlines, journals, authors, DOIs, PMC IDs, and dates.',
        category: 'research-news',
        pricingSummary: 'article-extracted $0.002',
        exampleInput: { queries: ['large language model clinical', 'CRISPR therapy'], maxPapersPerQuery: 10 },
    },
];

export const VECTORDATA_ACTORS: ReadonlyArray<VectorDataActorSpec> = RAW_CATALOG.map((entry) => ({
    ...entry,
    toolName: `vectordata_${entry.slug.replace(/-/g, '_')}`,
}));
