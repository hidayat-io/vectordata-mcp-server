export interface RunApifyActorParams {
    slug: string;
    input: Record<string, unknown>;
    token?: string;
    maxTotalChargeUsd?: number;
    timeoutMs?: number;
    fetchImpl?: typeof fetch;
}

export interface RunApifyActorResult {
    slug: string;
    actorId: string;
    maxTotalChargeUsd: number;
    timeoutMs: number;
    itemCount: number;
    items: unknown[];
}

export function clampMaxChargeUsd(val: unknown): number {
    const num = Number(val);
    if (!Number.isFinite(num)) return 0.5;
    const clamped = Math.max(0.01, Math.min(50, num));
    return Math.round(clamped * 100) / 100;
}

export function clampTimeoutMs(val: unknown): number {
    const num = Number(val);
    if (!Number.isFinite(num)) return 120000;
    return Math.max(5000, Math.min(300000, Math.trunc(num)));
}

export async function runApifyActor(params: RunApifyActorParams): Promise<RunApifyActorResult> {
    const token = (params.token ?? process.env.APIFY_TOKEN ?? '').trim();
    if (!token) {
        throw new Error(
            'APIFY_TOKEN environment variable is required to run VectorData Studio Actors. Get a token at https://console.apify.com/settings/integrations',
        );
    }

    if (!params.input || typeof params.input !== 'object' || Array.isArray(params.input)) {
        throw new Error('Tool argument "input" must be a plain JSON object.');
    }

    const maxTotalChargeUsd = clampMaxChargeUsd(params.maxTotalChargeUsd);
    const timeoutMs = clampTimeoutMs(params.timeoutMs);
    const timeoutSecs = Math.ceil(timeoutMs / 1000);
    const actorId = `vectordata-studio~${params.slug}`;
    const url = `https://api.apify.com/v2/acts/${encodeURIComponent(actorId)}/run-sync-get-dataset-items?maxTotalChargeUsd=${maxTotalChargeUsd}&timeout=${timeoutSecs}`;

    const fetchFn = params.fetchImpl ?? fetch;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
        const res = await fetchFn(url, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(params.input),
            signal: controller.signal,
        });

        const rawText = await res.text();
        if (!res.ok) {
            let errDetail = rawText.slice(0, 400);
            try {
                const parsedErr = JSON.parse(rawText) as { error?: { message?: string } };
                if (parsedErr?.error?.message) {
                    errDetail = parsedErr.error.message;
                }
            } catch {
                // keep raw slice
            }
            throw new Error(`Apify API error (${res.status}) for ${actorId}: ${errDetail}`);
        }

        let parsed: unknown;
        try {
            parsed = rawText.trim() ? JSON.parse(rawText) : [];
        } catch {
            throw new Error(`Apify API returned invalid JSON for ${actorId}`);
        }

        const items = Array.isArray(parsed) ? parsed : [parsed];
        return {
            slug: params.slug,
            actorId,
            maxTotalChargeUsd,
            timeoutMs,
            itemCount: items.length,
            items,
        };
    } finally {
        clearTimeout(timer);
    }
}
