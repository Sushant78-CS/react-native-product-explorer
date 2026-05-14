import { client } from './client';

export const getProducts = async (limit: number, skip: number, query?: string) => {
    const endpoint =
        query
            ? `/products/search?q=${query}&limit=${limit}&skip=${skip}`
            :
            `/products?limit=${limit}&skip=${skip}`;
    const response = await client.get(endpoint);
    return response.data;
};
