import type { WordDetailsRoot, SearchMeaningResponse } from './types.ts';

const DEFAULT_BASE_URL = 'https://ekilex.ee/api';

function buildQueryString(params: any = {}): string {
    const entries = Object.entries(params)
        .filter(([, value]) => value !== undefined && value !== null)
        .map(
            ([key, value]) =>
                `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`
        );

    return entries.length ? `?${entries.join('&')}` : '';
}

function ensureFetch(): void {
    if (typeof fetch !== 'function') {
        throw new Error('fetch is not available in this environment. Use Node 18+ or a browser-like runtime.');
    }
}

class EkilexClient {
    private apiKey: string;
    private baseUrl: string;

    constructor({ apiKey, baseUrl = DEFAULT_BASE_URL }: any = {}) {
        if (!apiKey) {
            throw new Error('apiKey is required');
        }

        this.apiKey = apiKey;
        this.baseUrl = baseUrl.replace(/\/+$/, '');
        ensureFetch();
    }

    private async request(method: string, path: string, { query, body, headers }: any = {}): Promise<any> {
        const url = `${this.baseUrl}${path}${buildQueryString(query)}`;
        const requestHeaders: any = {
            'Content-Type': 'application/json',
            'ekilex-api-key': this.apiKey,
            ...headers,
        };

        const init: any = {
            method,
            headers: requestHeaders,
        };

        if (body !== undefined && body !== null) {
            init.body = typeof body === 'string' ? body : JSON.stringify(body);
        }

        const res = await fetch(url, init);
        const contentType = res.headers.get('content-type') || '';
        const text = await res.text();
        const payload = contentType.includes('application/json')
            ? JSON.parse(text || 'null')
            : text;

        if (!res.ok) {
            const error: any = new Error(`Ekilex API request failed: ${res.status} ${res.statusText}`);
            error.status = res.status;
            error.statusText = res.statusText;
            error.url = url;
            error.response = payload;
            throw error;
        }

        return payload;
    }

    getEndpoints(): Promise<any> {
        return this.request('GET', '/endpoints');
    }

    searchWord(word: any, datasets?: any): Promise<any> {
        const path = datasets
            ? `/word/search/${encodeURIComponent(word)}/${encodeURIComponent(datasets)}`
            : `/word/search/${encodeURIComponent(word)}`;
        return this.request('GET', path);
    }

    getWordDetails(wordId: any, datasets?: any): Promise<WordDetailsRoot> {
        const path = datasets
            ? `/word/details/${encodeURIComponent(wordId)}/${encodeURIComponent(datasets)}`
            : `/word/details/${encodeURIComponent(wordId)}`;
        return this.request('GET', path);
    }

    searchMeaning(word: any, datasets?: any): Promise<SearchMeaningResponse> {
        const path = datasets
            ? `/meaning/search/${encodeURIComponent(word)}/${encodeURIComponent(datasets)}`
            : `/meaning/search/${encodeURIComponent(word)}`;
        return this.request('GET', path);
    }

    getMeaningDetails(meaningId: any, datasets?: any): Promise<any> {
        const path = datasets
            ? `/meaning/details/${encodeURIComponent(meaningId)}/${encodeURIComponent(datasets)}`
            : `/meaning/details/${encodeURIComponent(meaningId)}`;
        return this.request('GET', path);
    }

    getPublicWord(datasetCode: any, tagName?: any): Promise<any> {
        const path = tagName
            ? `/public_word/${encodeURIComponent(datasetCode)}/${encodeURIComponent(tagName)}`
            : `/public_word/${encodeURIComponent(datasetCode)}`;
        return this.request('GET', path);
    }

    getWordIds(wordValue: any, datasetCode: any, lang: any): Promise<any> {
        return this.request('GET', `/word/ids/${encodeURIComponent(wordValue)}/${encodeURIComponent(datasetCode)}/${encodeURIComponent(lang)}`);
    }

    getClassifiers(classifierName: any): Promise<any> {
        return this.request('GET', `/classifiers/${encodeURIComponent(classifierName)}`);
    }

    getDomainOrigins(): Promise<any> {
        return this.request('GET', '/domainorigins');
    }

    getDomains(origin: any): Promise<any> {
        return this.request('GET', `/domains/${encodeURIComponent(origin)}`);
    }

    getDatasets(): Promise<any> {
        return this.request('GET', '/datasets');
    }

    searchSource(searchFilter: any): Promise<any> {
        return this.request('GET', `/source/search/${encodeURIComponent(searchFilter)}`);
    }

    getSourceDetails(sourceId: any): Promise<any> {
        return this.request('GET', `/source/details/${encodeURIComponent(sourceId)}`);
    }

    getParadigmDetails(wordId: any): Promise<any> {
        return this.request('GET', `/paradigm/details/${encodeURIComponent(wordId)}`);
    }

    searchForm(formValue: any): Promise<{ wordId: number, wordValue: string, lang: string, homonymNr: number }[]> {
        return this.request('GET', `/form/search/${encodeURIComponent(formValue)}`);
    }

    searchFreqCorp(): Promise<any> {
        return this.request('GET', '/freq_corp/search');
    }

    getFreeformDetails(freeformId: any): Promise<any> {
        return this.request('GET', `/freeform/details/${encodeURIComponent(freeformId)}`);
    }

    getTermMeaningDetails(meaningId: any, datasetCode?: any): Promise<any> {
        const path = datasetCode
            ? `/term-meaning/details/${encodeURIComponent(meaningId)}/${encodeURIComponent(datasetCode)}`
            : `/term-meaning/details/${encodeURIComponent(meaningId)}`;
        return this.request('GET', path);
    }

    getLexWordDetails(wordId: any, datasetCode: any): Promise<any> {
        return this.request('GET', `/lex-word/details/${encodeURIComponent(wordId)}/${encodeURIComponent(datasetCode)}`);
    }
}

export { EkilexClient };
