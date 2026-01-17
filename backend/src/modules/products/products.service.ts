import { Injectable } from '@nestjs/common';
import { db } from '../../firebase';
import { CreateProductDto, UpdateProductDto, ProductResponseDto } from './dto/product.dto';

@Injectable()
export class ProductsService {
  async getAllProducts(
    category?: string,
    search?: string,
  ): Promise<ProductResponseDto[]> {
    try {
      let query: any = db.collection('products');

      if (category && category !== 'All') {
        query = query.where('category', '==', category);
      }

      const snapshot = await query.get();
      let products = snapshot.docs.map(
        (doc) =>
          ({
            id: doc.id,
            ...doc.data(),
          } as ProductResponseDto),
      );

      if (search) {
        const searchLower = search.toLowerCase();
        products = products.filter(
          (p) =>
            p.name.toLowerCase().includes(searchLower) ||
            p.description.toLowerCase().includes(searchLower),
        );
      }

      return products;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  }

  async getProduct(id: string): Promise<ProductResponseDto> {
    try {
      const doc = await db.collection('products').doc(id).get();
      if (!doc.exists) {
        throw new Error('Product not found');
      }
      return { id: doc.id, ...doc.data() } as ProductResponseDto;
    } catch (error) {
      console.error('Error fetching product:', error);
      throw error;
    }
  }

  async createProduct(createProductDto: CreateProductDto): Promise<ProductResponseDto> {
    try {
      const newProduct = {
        ...createProductDto,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      const docRef = await db.collection('products').add(newProduct);
      return { id: docRef.id, ...newProduct } as ProductResponseDto;
    } catch (error) {
      console.error('Error creating product:', error);
      throw error;
    }
  }

  async updateProduct(
    id: string,
    updateProductDto: UpdateProductDto,
  ): Promise<ProductResponseDto> {
    try {
      const updateData = {
        ...updateProductDto,
        updatedAt: new Date().toISOString(),
      };

      await db.collection('products').doc(id).update(updateData);

      const doc = await db.collection('products').doc(id).get();
      return { id: doc.id, ...doc.data() } as ProductResponseDto;
    } catch (error) {
      console.error('Error updating product:', error);
      throw error;
    }
  }

  async deleteProduct(id: string): Promise<void> {
    try {
      await db.collection('products').doc(id).delete();
    } catch (error) {
      console.error('Error deleting product:', error);
      throw error;
    }
  }
}

