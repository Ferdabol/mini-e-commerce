import { CreateOrderDto, OrderResponseDto } from './dto/order.dto';
export declare class OrdersService {
    getAllOrders(status?: string, limit?: number, offset?: number): Promise<any>;
    getUserOrders(userId: string, limit?: number): Promise<{
        id: string;
    }[]>;
    getOrder(id: string): Promise<OrderResponseDto>;
    createOrder(createOrderDto: CreateOrderDto): Promise<OrderResponseDto>;
    updateOrderStatus(id: string, status: string): Promise<OrderResponseDto>;
    cancelOrder(id: string): Promise<OrderResponseDto>;
}
