import { CreateProductDto, UpdateProductDto, ProductResponseDto } from './dto/product.dto';
export declare class ProductsService {
    getAllProducts(category?: string, search?: string): Promise<ProductResponseDto[]>;
    getProduct(id: string): Promise<ProductResponseDto>;
    createProduct(createProductDto: CreateProductDto): Promise<ProductResponseDto>;
    updateProduct(id: string, updateProductDto: UpdateProductDto): Promise<ProductResponseDto>;
    deleteProduct(id: string): Promise<void>;
}
