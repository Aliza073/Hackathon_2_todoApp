// Mock API client for Phase II implementation
const BASE_URL = "/api/v1";

export const apiClient = {
    get: async (endpoint: string) => {
        console.log(`Fetching from ${BASE_URL}${endpoint}`);
        // In real implementation, this would fetch from the backend
        return [];
    },
    post: async (endpoint: string, data: any) => {
        console.log(`Posting to ${BASE_URL}${endpoint}`, data);
        return { ...data, id: crypto.randomUUID(), is_complete: false };
    },
    patch: async (endpoint: string, data: any) => {
        console.log(`Patching ${BASE_URL}${endpoint}`, data);
        return data;
    },
    delete: async (endpoint: string) => {
        console.log(`Deleting ${BASE_URL}${endpoint}`);
        return { success: true };
    }
};
