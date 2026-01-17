import { OrdersService } from './orders.service';
import { CreateOrderDto, OrderResponseDto } from './dto/order.dto';
export declare class OrdersController {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
    /**
     * Get all orders (Admin only)
     */
    getAllOrders(status?: string, limit?: number, offset?: number): Promise<any>;
    /**
     * Get user orders
     */
    getUserOrders(userId: string, limit?: number): Promise<{
        id: string;
    }[]>;
    /**
     * Get single order by ID
     */
    getOrder(id: string): Promise<OrderResponseDto>;
    /**
     * Create new order
     */
    createOrder(createOrderDto: CreateOrderDto): Promise<OrderResponseDto>;
    /**
     * Update order status (Admin only)
     */
    updateOrderStatus(id: string, body: {
        status: string;
    }): Promise<OrderResponseDto>;
    /**
     * Cancel order
     */
    cancelOrder(id: string): Promise<OrderResponseDto>;
}
