# VectorData Studio MCP Server (`vectordata-mcp-server`)

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-hidayat-io-vectordata-mcp-server-a107c7dd/badge.svg)](https://www.tensorblock.co/mcp/servers/github-hidayat-io-vectordata-mcp-server-a107c7dd)

Official MIT-licensed **Model Context Protocol (MCP)** stdio server exposing all **30 zero-browser VectorData Studio Apify Actors** for B2B enrichment, SEO/GEO auditing, e-commerce intelligence, RAG knowledge ingestion, developer due diligence, and research monitoring.

- **Documentation Hub:** [https://hidayat-io.github.io/vectordata-hub/](https://hidayat-io.github.io/vectordata-hub/)
- **MCP Server Setup Guide:** [https://hidayat-io.github.io/vectordata-hub/guides/vectordata-mcp-server.html](https://hidayat-io.github.io/vectordata-hub/guides/vectordata-mcp-server.html)
- **Apify Store Portfolio:** [https://apify.com/vectordata-studio](https://apify.com/vectordata-studio)

## Why VectorData Studio MCP?
- **31 Registered MCP Tools:** `vectordata_list_tools` (offline discovery by category/keyword) + **30** dedicated Actor tools (`vectordata_*`).
- **Zero Headless Browser Overhead (`~0.0005 CU`):** Every Actor runs pure HTTP/DNS/JSON/XML extraction without Chromium startup lag.
- **Built-In Spend Guardrails:** Every call enforces `maxTotalChargeUsd` (default `$0.50`, clamped `0.01`–`50.00`) and `timeoutMs` (`5000`–`300000`) with zero false billing on invalid inputs.

## Quick Start

```bash
npm install
npm run build
APIFY_TOKEN=your_apify_token node dist/cli.js
```

## Claude Desktop / Cursor Configuration (`mcp.json`)

```json
{
  "mcpServers": {
    "vectordata-studio": {
      "command": "npx",
      "args": ["-y", "vectordata-mcp-server"],
      "env": {
        "APIFY_TOKEN": "YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

Or using a local build:

```json
{
  "mcpServers": {
    "vectordata-studio": {
      "command": "node",
      "args": ["/path/to/vectordata-mcp-server/dist/cli.js"],
      "env": {
        "APIFY_TOKEN": "YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

## Complete 30-Actor MCP Tool Catalog

Plus `vectordata_list_tools` for filtering tools by `category` or `search` without requiring `APIFY_TOKEN`.

| # | MCP Tool Name | Category | Pay-Per-Event Pricing |
| :---: | :--- | :--- | :--- |
| 1 | `vectordata_shopify_app_churn_radar` | `ecommerce` | `app-profile` $0.01, `review-analyzed` $0.004 |
| 2 | `vectordata_ecom_ai_shopping_auditor` | `ecommerce` | `store-audited` $0.008 |
| 3 | `vectordata_b2b_email_deliverability_auditor` | `b2b-lead-gen` | `domain-audited` $0.005 |
| 4 | `vectordata_ats_tech_hiring_radar` | `b2b-lead-gen` | `job-extracted` $0.0015 |
| 5 | `vectordata_wp_plugin_churn_radar` | `ecommerce` | `plugin-profile` $0.005, `review-analyzed` $0.003 |
| 6 | `vectordata_hn_buying_intent_radar` | `b2b-lead-gen` | `signal-extracted` $0.002 |
| 7 | `vectordata_oss_package_risk_auditor` | `developer-ops` | `package-audited` $0.003 |
| 8 | `vectordata_saas_status_outage_radar` | `developer-ops` | `status-checked` $0.004 |
| 9 | `vectordata_website_tech_stack_contact_enricher` | `b2b-lead-gen` | `domain-enriched` $0.005 |
| 10 | `vectordata_website_seo_geo_metadata_auditor` | `seo-geo` | `page-audited` $0.004 |
| 11 | `vectordata_apple_app_store_reviews_scraper` | `app-intelligence` | `app-profile` $0.01, `review-extracted` $0.003 |
| 12 | `vectordata_google_news_rss_scraper` | `research-news` | `article-extracted` $0.002 |
| 13 | `vectordata_shopify_products_store_scraper` | `ecommerce` | `product-extracted` $0.001 |
| 14 | `vectordata_podcast_directory_lead_scraper` | `b2b-lead-gen` | `podcast-extracted` $0.005 |
| 15 | `vectordata_website_to_llm_markdown_crawler` | `rag-ai` | `page-converted` $0.002 |
| 16 | `vectordata_pdf_text_markdown_extractor` | `rag-ai` | `pdf-extracted` $0.005 |
| 17 | `vectordata_google_play_app_scraper` | `app-intelligence` | `app-profile` $0.005, `review-extracted` $0.001 |
| 18 | `vectordata_website_contact_email_extractor` | `b2b-lead-gen` | `domain-extracted` $0.004 |
| 19 | `vectordata_youtube_channel_rss_monitor` | `research-news` | `channel-checked` $0.004, `video-extracted` $0.001 |
| 20 | `vectordata_sitemap_url_extractor` | `seo-geo` | `sitemap-extracted` $0.004 |
| 21 | `vectordata_remote_jobs_aggregator_scraper` | `b2b-lead-gen` | `job-extracted` $0.001 |
| 22 | `vectordata_github_repo_lead_scraper` | `developer-ops` | `repo-extracted` $0.002 |
| 23 | `vectordata_sec_edgar_filings_scraper` | `research-news` | `filing-extracted` $0.003 |
| 24 | `vectordata_arxiv_research_paper_scraper` | `research-news` | `paper-extracted` $0.002 |
| 25 | `vectordata_wikipedia_rag_knowledge_scraper` | `rag-ai` | `article-extracted` $0.003 |
| 26 | `vectordata_y_combinator_companies_scraper` | `b2b-lead-gen` | `company-extracted` $0.001 |
| 27 | `vectordata_product_hunt_launches_scraper` | `b2b-lead-gen` | `launch-extracted` $0.002 |
| 28 | `vectordata_domain_whois_rdap_ssl_auditor` | `seo-geo` | `domain-audited` $0.004 |
| 29 | `vectordata_wayback_machine_archive_scraper` | `seo-geo` | `snapshot-extracted` $0.001 |
| 30 | `vectordata_pubmed_biomedical_papers_scraper` | `research-news` | `article-extracted` $0.002 |

## License

MIT — see [LICENSE](./LICENSE).
