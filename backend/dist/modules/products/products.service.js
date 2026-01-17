"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const firebase_1 = require("../../firebase");
let ProductsService = class ProductsService {
    async getAllProducts(category, search) {
        try {
            let query = firebase_1.db.collection('products');
            if (category && category !== 'All') {
                query = query.where('category', '==', category);
            }
            const snapshot = await query.get();
            let products = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));
            if (search) {
                const searchLower = search.toLowerCase();
                products = products.filter((p) => p.name.toLowerCase().includes(searchLower) ||
                    p.description.toLowerCase().includes(searchLower));
            }
            return products;
        }
        catch (error) {
            console.error('Error fetching products:', error);
            throw error;
        }
    }
    async getProduct(id) {
        try {
            const doc = await firebase_1.db.collection('products').doc(id).get();
            if (!doc.exists) {
                throw new Error('Product not found');
            }
            return { id: doc.id, ...doc.data() };
        }
        catch (error) {
            console.error('Error fetching product:', error);
            throw error;
        }
    }
    async createProduct(createProductDto) {
        try {
            const newProduct = {
                ...createProductDto,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            };
            const docRef = await firebase_1.db.collection('products').add(newProduct);
            return { id: docRef.id, ...newProduct };
        }
        catch (error) {
            console.error('Error creating product:', error);
            throw error;
        }
    }
    async updateProduct(id, updateProductDto) {
        try {
            const updateData = {
                ...updateProductDto,
                updatedAt: new Date().toISOString(),
            };
            await firebase_1.db.collection('products').doc(id).update(updateData);
            const doc = await firebase_1.db.collection('products').doc(id).get();
            return { id: doc.id, ...doc.data() };
        }
        catch (error) {
            console.error('Error updating product:', error);
            throw error;
        }
    }
    async deleteProduct(id) {
        try {
            await firebase_1.db.collection('products').doc(id).delete();
        }
        catch (error) {
            console.error('Error deleting product:', error);
            throw error;
        }
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)()
], ProductsService);
