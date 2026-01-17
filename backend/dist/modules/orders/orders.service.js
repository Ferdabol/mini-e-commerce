"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const firebase_1 = require("../../firebase");
let OrdersService = class OrdersService {
    async getAllOrders(status, limit = 10, offset = 0) {
        try {
            let query = firebase_1.db.collection('orders');
            if (status) {
                query = query.where('status', '==', status);
            }
            const snapshot = await query.limit(limit).offset(offset).get();
            return snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));
        }
        catch (error) {
            console.error('Error fetching orders:', error);
            throw error;
        }
    }
    async getUserOrders(userId, limit = 10) {
        try {
            const snapshot = await firebase_1.db
                .collection('orders')
                .where('userId', '==', userId)
                .limit(limit)
                .get();
            return snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));
        }
        catch (error) {
            console.error('Error fetching user orders:', error);
            throw error;
        }
    }
    async getOrder(id) {
        try {
            const doc = await firebase_1.db.collection('orders').doc(id).get();
            if (!doc.exists) {
                throw new Error('Order not found');
            }
            return { id: doc.id, ...doc.data() };
        }
        catch (error) {
            console.error('Error fetching order:', error);
            throw error;
        }
    }
    async createOrder(createOrderDto) {
        try {
            const newOrder = {
                ...createOrderDto,
                status: 'Confirmed',
                createdAt: new Date().toISOString(),
            };
            // Update stock for each product
            for (const item of createOrderDto.items) {
                const productRef = firebase_1.db.collection('products').doc(item.id);
                const productDoc = await productRef.get();
                if (productDoc.exists) {
                    const currentStock = productDoc.data().stock || 0;
                    await productRef.update({
                        stock: Math.max(0, currentStock - item.quantity),
                    });
                }
            }
            const docRef = await firebase_1.db.collection('orders').add(newOrder);
            return { id: docRef.id, ...newOrder };
        }
        catch (error) {
            console.error('Error creating order:', error);
            throw error;
        }
    }
    async updateOrderStatus(id, status) {
        try {
            await firebase_1.db.collection('orders').doc(id).update({
                status,
                updatedAt: new Date().toISOString(),
            });
            const doc = await firebase_1.db.collection('orders').doc(id).get();
            return { id: doc.id, ...doc.data() };
        }
        catch (error) {
            console.error('Error updating order status:', error);
            throw error;
        }
    }
    async cancelOrder(id) {
        try {
            const orderDoc = await firebase_1.db.collection('orders').doc(id).get();
            if (!orderDoc.exists) {
                throw new Error('Order not found');
            }
            const orderData = orderDoc.data();
            // Restore stock for each item
            for (const item of orderData.items) {
                const productRef = firebase_1.db.collection('products').doc(item.id);
                const productDoc = await productRef.get();
                if (productDoc.exists) {
                    const currentStock = productDoc.data().stock || 0;
                    await productRef.update({
                        stock: currentStock + item.quantity,
                    });
                }
            }
            // Update order status
            await firebase_1.db.collection('orders').doc(id).update({
                status: 'Cancelled',
                updatedAt: new Date().toISOString(),
            });
            const updatedDoc = await firebase_1.db.collection('orders').doc(id).get();
            return { id: updatedDoc.id, ...updatedDoc.data() };
        }
        catch (error) {
            console.error('Error cancelling order:', error);
            throw error;
        }
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)()
], OrdersService);
