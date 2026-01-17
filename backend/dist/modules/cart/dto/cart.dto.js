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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CartResponseDto = exports.UpdateCartItemDto = exports.AddToCartDto = exports.CartItemDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class CartItemDto {
    id;
    name;
    price;
    quantity;
    image;
    maxStock;
}
exports.CartItemDto = CartItemDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Product ID',
        example: 'prod_001',
    }),
    __metadata("design:type", String)
], CartItemDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Product name',
        example: 'Wireless Headphones',
    }),
    __metadata("design:type", String)
], CartItemDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Product price',
        example: 99.99,
        type: Number,
    }),
    __metadata("design:type", Number)
], CartItemDto.prototype, "price", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Quantity in cart',
        example: 2,
        type: Number,
    }),
    __metadata("design:type", Number)
], CartItemDto.prototype, "quantity", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Product image',
        example: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    }),
    __metadata("design:type", String)
], CartItemDto.prototype, "image", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Maximum available stock',
        example: 15,
        type: Number,
    }),
    __metadata("design:type", Number)
], CartItemDto.prototype, "maxStock", void 0);
class AddToCartDto {
    productId;
    quantity;
}
exports.AddToCartDto = AddToCartDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Product ID to add',
        example: 'prod_001',
    }),
    __metadata("design:type", String)
], AddToCartDto.prototype, "productId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Quantity to add',
        example: 1,
        type: Number,
        minimum: 1,
    }),
    __metadata("design:type", Number)
], AddToCartDto.prototype, "quantity", void 0);
class UpdateCartItemDto {
    productId;
    quantity;
}
exports.UpdateCartItemDto = UpdateCartItemDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Product ID',
        example: 'prod_001',
    }),
    __metadata("design:type", String)
], UpdateCartItemDto.prototype, "productId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'New quantity',
        example: 3,
        type: Number,
        minimum: 1,
    }),
    __metadata("design:type", Number)
], UpdateCartItemDto.prototype, "quantity", void 0);
class CartResponseDto {
    items;
    total;
    itemCount;
}
exports.CartResponseDto = CartResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Array of items in cart',
        type: [CartItemDto],
    }),
    __metadata("design:type", Array)
], CartResponseDto.prototype, "items", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Total price of all items',
        example: 199.98,
        type: Number,
    }),
    __metadata("design:type", Number)
], CartResponseDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number of items in cart',
        example: 2,
        type: Number,
    }),
    __metadata("design:type", Number)
], CartResponseDto.prototype, "itemCount", void 0);
