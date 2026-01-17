"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const cart_dto_1 = require("./dto/cart.dto");
let CartController = class CartController {
    /**
     * Get current cart
     */
    getCart() {
        return {
            items: [],
            total: 0,
            itemCount: 0,
        };
    }
    /**
     * Add item to cart
     */
    addToCart(addToCartDto) {
        return { message: 'Item added to cart', data: addToCartDto };
    }
    /**
     * Update cart item quantity
     */
    updateCartItem(productId, body) {
        return {
            message: 'Cart item updated',
            productId,
            quantity: body.quantity,
        };
    }
    /**
     * Remove item from cart
     */
    removeFromCart(productId) {
        return { message: 'Item removed from cart', productId };
    }
    /**
     * Clear entire cart
     */
    clearCart() {
        return { message: 'Cart cleared' };
    }
    /**
     * Get cart summary
     */
    getCartSummary() {
        return { total: 0, itemCount: 0 };
    }
};
exports.CartController = CartController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get shopping cart',
        description: 'Retrieve current user shopping cart with all items',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Cart retrieved successfully',
        type: cart_dto_1.CartResponseDto,
    }),
    (0, swagger_1.ApiResponse)({
        status: 401,
        description: 'Unauthorized',
    }),
    (0, swagger_1.ApiResponse)({
        status: 500,
        description: 'Internal server error',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CartController.prototype, "getCart", null);
__decorate([
    (0, common_1.Post)('items'),
    (0, common_1.HttpCode)(201),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, swagger_1.ApiOperation)({
        summary: 'Add item to cart',
        description: 'Add a product to shopping cart or increase quantity if already in cart',
    }),
    (0, swagger_1.ApiBody)({
        type: cart_dto_1.AddToCartDto,
        description: 'Product to add',
    }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Item added to cart successfully',
        type: cart_dto_1.CartResponseDto,
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Invalid product ID or quantity exceeds available stock',
    }),
    (0, swagger_1.ApiResponse)({
        status: 401,
        description: 'Unauthorized',
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Product not found',
    }),
    (0, swagger_1.ApiResponse)({
        status: 500,
        description: 'Internal server error',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [cart_dto_1.AddToCartDto]),
    __metadata("design:returntype", void 0)
], CartController.prototype, "addToCart", null);
__decorate([
    (0, common_1.Put)('items/:productId'),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, swagger_1.ApiOperation)({
        summary: 'Update cart item quantity',
        description: 'Update the quantity of an item in the shopping cart',
    }),
    (0, swagger_1.ApiParam)({
        name: 'productId',
        description: 'Product ID to update',
        example: 'prod_001',
    }),
    (0, swagger_1.ApiBody)({
        schema: {
            type: 'object',
            properties: {
                quantity: {
                    type: 'number',
                    example: 5,
                    description: 'New quantity (must be > 0)',
                    minimum: 1,
                },
            },
            required: ['quantity'],
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Cart item updated successfully',
        type: cart_dto_1.CartResponseDto,
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Invalid quantity or quantity exceeds available stock',
    }),
    (0, swagger_1.ApiResponse)({
        status: 401,
        description: 'Unauthorized',
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Product not found in cart',
    }),
    (0, swagger_1.ApiResponse)({
        status: 500,
        description: 'Internal server error',
    }),
    __param(0, (0, common_1.Param)('productId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], CartController.prototype, "updateCartItem", null);
__decorate([
    (0, common_1.Delete)('items/:productId'),
    (0, common_1.HttpCode)(204),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, swagger_1.ApiOperation)({
        summary: 'Remove item from cart',
        description: 'Remove a product completely from shopping cart',
    }),
    (0, swagger_1.ApiParam)({
        name: 'productId',
        description: 'Product ID to remove',
        example: 'prod_001',
    }),
    (0, swagger_1.ApiResponse)({
        status: 204,
        description: 'Item removed from cart successfully',
    }),
    (0, swagger_1.ApiResponse)({
        status: 401,
        description: 'Unauthorized',
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Product not found in cart',
    }),
    (0, swagger_1.ApiResponse)({
        status: 500,
        description: 'Internal server error',
    }),
    __param(0, (0, common_1.Param)('productId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CartController.prototype, "removeFromCart", null);
__decorate([
    (0, common_1.Delete)(),
    (0, common_1.HttpCode)(204),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, swagger_1.ApiOperation)({
        summary: 'Clear shopping cart',
        description: 'Remove all items from shopping cart',
    }),
    (0, swagger_1.ApiResponse)({
        status: 204,
        description: 'Cart cleared successfully',
    }),
    (0, swagger_1.ApiResponse)({
        status: 401,
        description: 'Unauthorized',
    }),
    (0, swagger_1.ApiResponse)({
        status: 500,
        description: 'Internal server error',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CartController.prototype, "clearCart", null);
__decorate([
    (0, common_1.Get)('summary'),
    (0, swagger_1.ApiBearerAuth)('access-token'),
    (0, swagger_1.ApiOperation)({
        summary: 'Get cart summary',
        description: 'Get quick summary of cart (total, item count)',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Cart summary retrieved',
        schema: {
            type: 'object',
            properties: {
                total: {
                    type: 'number',
                    example: 299.97,
                },
                itemCount: {
                    type: 'number',
                    example: 3,
                },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
        status: 401,
        description: 'Unauthorized',
    }),
    (0, swagger_1.ApiResponse)({
        status: 500,
        description: 'Internal server error',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CartController.prototype, "getCartSummary", null);
exports.CartController = CartController = __decorate([
    (0, swagger_1.ApiTags)('Cart'),
    (0, common_1.Controller)('api/cart')
], CartController);
