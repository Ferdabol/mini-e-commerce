export declare class CartItemDto {
    id: string;
    name: string;
    price: number;
    quantity: number;
    image?: string;
    maxStock: number;
}
export declare class AddToCartDto {
    productId: string;
    quantity: number;
}
export declare class UpdateCartItemDto {
    productId: string;
    quantity: number;
}
export declare class CartResponseDto {
    items: CartItemDto[];
    total: number;
    itemCount: number;
}
