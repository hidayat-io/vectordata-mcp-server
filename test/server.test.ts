import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { clampMaxChargeUsd, clampTimeoutMs, runApifyActor } from '../src/apify-client.js';
import { VECTORDATA_ACTORS } from '../src/catalog.js';
import { createVectorDataMcpServer } from '../src/server.js';

test('catalog exports all 30 unique VectorData Studio Actor slugs and toolNames', () => {
    assert.equal(VECTORDATA_ACTORS.length, 30);
    const slugSet = new Set(VECTORDATA_ACTORS.map((a) => a.slug));
    const toolSet = new Set(VECTORDATA_ACTORS.map((a) => a.toolName));
    assert.equal(slugSet.size, 30);
    assert.equal(toolSet.size, 30);
    for (const actor of VECTORDATA_ACTORS) {
        assert.equal(actor.toolName, `vectordata_${actor.slug.replace(/-/g, '_')}`);
        assert.ok(actor.pricingSummary.length > 0);
        assert.ok(Object.keys(actor.exampleInput).length > 0);
    }
});

test('clampMaxChargeUsd and clampTimeoutMs enforce strict numeric bounds', () => {
    assert.equal(clampMaxChargeUsd(undefined), 0.5);
    assert.equal(clampMaxChargeUsd(-5), 0.01);
    assert.equal(clampMaxChargeUsd(1000), 50);
    assert.equal(clampMaxChargeUsd(2.345), 2.35);

    assert.equal(clampTimeoutMs(undefined), 120000);
    assert.equal(clampTimeoutMs(100), 5000);
    assert.equal(clampTimeoutMs(999999), 300000);
});

test('runApifyActor fails clearly when APIFY_TOKEN is missing', async () => {
    const prevToken = process.env.APIFY_TOKEN;
    delete process.env.APIFY_TOKEN;
    try {
        await assert.rejects(
            () =>
                runApifyActor({
                    slug: 'b2b-email-deliverability-auditor',
                    input: { domains: ['stripe.com'] },
                    token: '',
                }),
            /APIFY_TOKEN environment variable is required/,
        );
    } finally {
        if (prevToken !== undefined) process.env.APIFY_TOKEN = prevToken;
    }
});

test('runApifyActor handles mocked happy-path JSON and HTTP 4xx/5xx errors safely', async () => {
    let capturedUrl = '';
    let capturedAuth = '';
    const okFetch = (async (url: string | URL | Request, init?: RequestInit) => {
        capturedUrl = String(url);
        capturedAuth = String((init?.headers as Record<string, string>)?.Authorization ?? '');
        return new Response(JSON.stringify([{ domain: 'stripe.com', status: 'ok', deliverabilityScore: 98 }]), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
        });
    }) as typeof fetch;

    const okRes = await runApifyActor({
        slug: 'b2b-email-deliverability-auditor',
        input: { domains: ['stripe.com'] },
        token: 'test-token-123',
        maxTotalChargeUsd: 1.25,
        timeoutMs: 30000,
        fetchImpl: okFetch,
    });

    assert.ok(
        capturedUrl.startsWith(
            'https://api.apify.com/v2/acts/vectordata-studio~b2b-email-deliverability-auditor/run-sync-get-dataset-items?',
        ),
    );
    assert.ok(capturedUrl.includes('maxTotalChargeUsd=1.25'));
    assert.ok(capturedUrl.includes('timeout=30'));
    assert.equal(capturedAuth, 'Bearer test-token-123');
    assert.equal(okRes.itemCount, 1);

    const errFetch = (async () =>
        new Response(JSON.stringify({ error: { message: 'Actor not found or invalid input' } }), {
            status: 400,
            headers: { 'Content-Type': 'application/json' },
        })) as typeof fetch;

    await assert.rejects(
        () =>
            runApifyActor({
                slug: 'b2b-email-deliverability-auditor',
                input: { domains: ['stripe.com'] },
                token: 'test-token-123',
                fetchImpl: errFetch,
            }),
        /Apify API error \(400\)/,
    );

    const server = createVectorDataMcpServer({ token: 'test-token-123', fetchImpl: okFetch });
    assert.ok(server);
});

test('stdio JSON-RPC end-to-end: spawns dist/cli.js, lists all 31 tools, and calls vectordata_list_tools', async () => {
    const cliPath = path.resolve('dist/cli.js');
    const child = spawn(process.execPath, [cliPath], {
        stdio: ['pipe', 'pipe', 'pipe'],
        env: { ...process.env, APIFY_TOKEN: '' },
    });

    let buffer = '';
    const responses = new Map<number, Record<string, unknown>>();
    const waiters = new Map<number, (msg: Record<string, unknown>) => void>();

    child.stdout.setEncoding('utf8');
    child.stdout.on('data', (chunk: string) => {
        buffer += chunk;
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';
        for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed) continue;
            const parsed = JSON.parse(trimmed) as Record<string, unknown>;
            if (typeof parsed.id === 'number') {
                responses.set(parsed.id, parsed);
                const waiter = waiters.get(parsed.id);
                if (waiter) {
                    waiters.delete(parsed.id);
                    waiter(parsed);
                }
            }
        }
    });

    function sendRpc(msg: Record<string, unknown>): void {
        child.stdin.write(`${JSON.stringify(msg)}\n`);
    }

    function waitForId(id: number, timeoutMs = 8000): Promise<Record<string, unknown>> {
        const existing = responses.get(id);
        if (existing) return Promise.resolve(existing);
        return new Promise((resolve, reject) => {
            const timer = setTimeout(() => reject(new Error(`Timed out waiting for RPC id=${id}`)), timeoutMs);
            waiters.set(id, (msg) => {
                clearTimeout(timer);
                resolve(msg);
            });
        });
    }

    try {
        sendRpc({
            jsonrpc: '2.0',
            id: 1,
            method: 'initialize',
            params: {
                protocolVersion: '2024-11-05',
                capabilities: {},
                clientInfo: { name: 'mcp-test-client', version: '1.0.0' },
            },
        });
        const initRes = await waitForId(1);
        assert.ok(initRes.result, 'Expected initialize result');

        sendRpc({
            jsonrpc: '2.0',
            method: 'notifications/initialized',
        });

        sendRpc({
            jsonrpc: '2.0',
            id: 2,
            method: 'tools/list',
            params: {},
        });
        const listRes = (await waitForId(2)) as { result?: { tools?: Array<{ name: string }> } };
        const toolNames = (listRes.result?.tools ?? []).map((t) => t.name);
        assert.equal(toolNames.length, 31);
        assert.ok(toolNames.includes('vectordata_list_tools'));
        assert.ok(toolNames.includes('vectordata_pubmed_biomedical_papers_scraper'));

        sendRpc({
            jsonrpc: '2.0',
            id: 3,
            method: 'tools/call',
            params: {
                name: 'vectordata_list_tools',
                arguments: {},
            },
        });
        const callRes = (await waitForId(3)) as {
            result?: { content?: Array<{ type: string; text: string }> };
        };
        const payload = JSON.parse(callRes.result?.content?.[0]?.text ?? '{}') as {
            totalAvailable?: number;
            matchedCount?: number;
            tools?: Array<{ slug: string }>;
        };
        assert.equal(payload.totalAvailable, 30);
        assert.equal(payload.matchedCount, 30);
        assert.equal(payload.tools?.length, 30);

        sendRpc({
            jsonrpc: '2.0',
            id: 4,
            method: 'tools/call',
            params: {
                name: 'vectordata_b2b_email_deliverability_auditor',
                arguments: { input: { domains: ['stripe.com'] } },
            },
        });
        const missingTokenRes = (await waitForId(4)) as {
            result?: { isError?: boolean; content?: Array<{ type: string; text: string }> };
        };
        assert.equal(missingTokenRes.result?.isError, true);
        assert.match(missingTokenRes.result?.content?.[0]?.text ?? '', /APIFY_TOKEN environment variable is required/);
    } finally {
        child.kill();
    }
});
