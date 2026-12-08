import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { runApifyActor } from './apify-client.js';
import { VECTORDATA_ACTORS } from './catalog.js';

export interface VectorDataMcpServerOptions {
    token?: string;
    fetchImpl?: typeof fetch;
}

export function createVectorDataMcpServer(options: VectorDataMcpServerOptions = {}): McpServer {
    const server = new McpServer({
        name: 'vectordata-mcp-server',
        version: '1.0.0',
    });

    server.registerTool(
        'vectordata_list_tools',
        {
            title: 'List VectorData Studio Tools',
            description:
                'List all 30 zero-browser VectorData Studio Apify Actors with categories, pay-per-event USD pricing, and example inputs. Works offline without APIFY_TOKEN.',
            inputSchema: {
                category: z
                    .string()
                    .optional()
                    .describe(
                        'Optional category filter: ecommerce, b2b-lead-gen, seo-geo, rag-ai, developer-ops, research-news, app-intelligence.',
                    ),
                search: z
                    .string()
                    .optional()
                    .describe('Optional keyword filter matched against toolName, slug, title, or description.'),
            },
        },
        async ({ category, search }) => {
            const catFilter = category?.trim().toLowerCase();
            const searchFilter = search?.trim().toLowerCase();

            const filtered = VECTORDATA_ACTORS.filter((actor) => {
                if (catFilter && actor.category.toLowerCase() !== catFilter) return false;
                if (searchFilter) {
                    const haystack = `${actor.toolName} ${actor.slug} ${actor.title} ${actor.description}`.toLowerCase();
                    if (!haystack.includes(searchFilter)) return false;
                }
                return true;
            });

            return {
                content: [
                    {
                        type: 'text',
                        text: JSON.stringify(
                            {
                                totalAvailable: VECTORDATA_ACTORS.length,
                                matchedCount: filtered.length,
                                tools: filtered,
                            },
                            null,
                            2,
                        ),
                    },
                ],
            };
        },
    );

    for (const actor of VECTORDATA_ACTORS) {
        server.registerTool(
            actor.toolName,
            {
                title: actor.title,
                description: `${actor.description} | Pricing: ${actor.pricingSummary} | Example input: ${JSON.stringify(actor.exampleInput)}`,
                inputSchema: {
                    input: z
                        .record(z.unknown())
                        .describe(`Actor input object. Example: ${JSON.stringify(actor.exampleInput)}`),
                    maxTotalChargeUsd: z
                        .number()
                        .optional()
                        .describe('Spend cap in USD per run (0.01 to 50.00, default 0.50).'),
                    timeoutMs: z
                        .number()
                        .optional()
                        .describe('Sync run HTTP timeout in milliseconds (5000 to 300000, default 120000).'),
                },
            },
            async ({ input, maxTotalChargeUsd, timeoutMs }) => {
                try {
                    const result = await runApifyActor({
                        slug: actor.slug,
                        input,
                        token: options.token,
                        maxTotalChargeUsd,
                        timeoutMs,
                        fetchImpl: options.fetchImpl,
                    });
                    return {
                        content: [
                            {
                                type: 'text',
                                text: JSON.stringify(result, null, 2),
                            },
                        ],
                    };
                } catch (err) {
                    const message = err instanceof Error ? err.message : String(err);
                    return {
                        isError: true,
                        content: [
                            {
                                type: 'text',
                                text: message,
                            },
                        ],
                    };
                }
            },
        );
    }

    return server;
}
