export type Product = {
    url: string;
    price: string;
    name: string;
};

/**
 * In-memory storage for subscribed products. In a real application, this would be a database.
 */
export const memory = new Map<string, Product>()