export declare class CreateProductDto {
    name: string;
    description: string;
    price: number;
    stock: number;
    category: string;
    image: string;
}
export declare class UpdateProductDto {
    name?: string;
    description?: string;
    price?: number;
    stock?: number;
    category?: string;
    image?: string;
}
export declare class ProductResponseDto {
    id: string;
    name: string;
    description: string;
    price: number;
    stock: number;
    category: string;
    image: string;
    createdAt: string;
    updatedAt?: string;
}
