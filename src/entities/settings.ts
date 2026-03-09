export type Settings = {
    apiUrl?: string;
    authUrl: string;
    filesUrl?: string;
    /** Request timeout in milliseconds. No timeout by default. */
    timeoutMs?: number;
};
