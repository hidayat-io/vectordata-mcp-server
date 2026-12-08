#!/usr/bin/env node
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { createVectorDataMcpServer } from './server.js';

async function main(): Promise<void> {
    const server = createVectorDataMcpServer();
    const transport = new StdioServerTransport();
    await server.connect(transport);
}

main().catch((err) => {
    const msg = err instanceof Error ? err.message : String(err);
    process.stderr.write(`vectordata-mcp-server fatal error: ${msg}\n`);
    process.exit(1);
});
