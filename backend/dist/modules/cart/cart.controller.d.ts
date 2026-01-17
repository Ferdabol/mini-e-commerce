import { AddToCartDto } from './dto/cart.dto';
export declare class CartController {
    /**
     * Get current cart
     */
    getCart(): {
        items: any[];
        total: number;
        itemCount: number;
    };
    /**
     * Add item to cart
     */
    addToCart(addToCartDto: AddToCartDto): {
        message: string;
        data: AddToCartDto;
    };
    /**
     * Update cart item quantity
     */
    updateCartItem(productId: string, body: {
        quantity: number;
    }): {
        message: string;
        productId: string;
        quantity: number;
    };
    /**
     * Remove item from cart
     */
    removeFromCart(productId: string): {
        message: string;
        productId: string;
    };
    /**
     * Clear entire cart
     */
    clearCart(): {
        message: string;
    };
    /**
     * Get cart summary
     */
    getCartSummary(): {
        total: number;
        itemCount: number;
    };
}
