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
exports.OrderResponseDto = exports.CreateOrderDto = exports.ShippingInfoDto = exports.OrderItemDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class OrderItemDto {
    id;
    name;
    price;
    quantity;
    image;
}
exports.OrderItemDto = OrderItemDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Product ID',
        example: 'prod_001',
    }),
    __metadata("design:type", String)
], OrderItemDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Product name',
        example: 'Wireless Headphones',
    }),
    __metadata("design:type", String)
], OrderItemDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Product price at time of order',
        example: 99.99,
        type: Number,
    }),
    __metadata("design:type", Number)
], OrderItemDto.prototype, "price", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Quantity ordered',
        example: 2,
        type: Number,
    }),
    __metadata("design:type", Number)
], OrderItemDto.prototype, "quantity", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Product image',
        example: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    }),
    __metadata("design:type", String)
], OrderItemDto.prototype, "image", void 0);
class ShippingInfoDto {
    fullName;
    email;
    phone;
    address;
    city;
    state;
    zipCode;
    country;
    paymentMethod;
    cardNumber;
}
exports.ShippingInfoDto = ShippingInfoDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Customer full name',
        example: 'John Doe',
    }),
    __metadata("design:type", String)
], ShippingInfoDto.prototype, "fullName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Customer email address',
        example: 'john@example.com',
    }),
    __metadata("design:type", String)
], ShippingInfoDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Customer phone number',
        example: '+1-555-123-4567',
    }),
    __metadata("design:type", String)
], ShippingInfoDto.prototype, "phone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Shipping address',
        example: '123 Main St',
    }),
    __metadata("design:type", String)
], ShippingInfoDto.prototype, "address", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'City',
        example: 'New York',
    }),
    __metadata("design:type", String)
], ShippingInfoDto.prototype, "city", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'State/Province',
        example: 'NY',
    }),
    __metadata("design:type", String)
], ShippingInfoDto.prototype, "state", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Postal/ZIP code',
        example: '10001',
    }),
    __metadata("design:type", String)
], ShippingInfoDto.prototype, "zipCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Country',
        example: 'United States',
    }),
    __metadata("design:type", String)
], ShippingInfoDto.prototype, "country", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Payment method',
        enum: ['cod', 'card'],
        example: 'cod',
    }),
    __metadata("design:type", String)
], ShippingInfoDto.prototype, "paymentMethod", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Card number (required if paymentMethod is card)',
        example: '1234567890123456',
    }),
    __metadata("design:type", String)
], ShippingInfoDto.prototype, "cardNumber", void 0);
class CreateOrderDto {
    items;
    shippingInfo;
}
exports.CreateOrderDto = CreateOrderDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Array of items in the order',
        type: [OrderItemDto],
    }),
    __metadata("design:type", Array)
], CreateOrderDto.prototype, "items", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Shipping information',
        type: ShippingInfoDto,
    }),
    __metadata("design:type", ShippingInfoDto)
], CreateOrderDto.prototype, "shippingInfo", void 0);
class OrderResponseDto {
    id;
    items;
    total;
    shippingInfo;
    status;
    createdAt;
    updatedAt;
}
exports.OrderResponseDto = OrderResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Order unique identifier',
        example: 'order_12345',
    }),
    __metadata("design:type", String)
], OrderResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Array of items in the order',
        type: [OrderItemDto],
    }),
    __metadata("design:type", Array)
], OrderResponseDto.prototype, "items", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Order total amount',
        example: 199.98,
        type: Number,
    }),
    __metadata("design:type", Number)
], OrderResponseDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Shipping information',
        type: ShippingInfoDto,
    }),
    __metadata("design:type", ShippingInfoDto)
], OrderResponseDto.prototype, "shippingInfo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Order status',
        enum: ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'],
        example: 'Confirmed',
    }),
    __metadata("design:type", String)
], OrderResponseDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Order creation timestamp',
        example: '2024-01-17T10:00:00Z',
    }),
    __metadata("design:type", String)
], OrderResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Order last update timestamp',
        example: '2024-01-17T12:30:00Z',
    }),
    __metadata("design:type", String)
], OrderResponseDto.prototype, "updatedAt", void 0);
