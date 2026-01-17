export declare class OrderItemDto {
    id: string;
    name: string;
    price: number;
    quantity: number;
    image?: string;
}
export declare class ShippingInfoDto {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    paymentMethod: 'cod' | 'card';
    cardNumber?: string;
}
export declare class CreateOrderDto {
    items: OrderItemDto[];
    shippingInfo: ShippingInfoDto;
}
export declare class OrderResponseDto {
    id: string;
    items: OrderItemDto[];
    total: number;
    shippingInfo: ShippingInfoDto;
    status: string;
    createdAt: string;
    updatedAt?: string;
}
