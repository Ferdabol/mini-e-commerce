import { ProductsService } from './products.service';
import { CreateProductDto, UpdateProductDto, ProductResponseDto } from './dto/product.dto';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    /**
     * Get all products with optional filtering
     */
    getAllProducts(category?: string, search?: string): Promise<ProductResponseDto[]>;
    /**
     * Get single product by ID
     */
    getProduct(id: string): Promise<ProductResponseDto>;
    /**
     * Create new product (Admin only)
     */
    createProduct(createProductDto: CreateProductDto): Promise<ProductResponseDto>;
    /**
     * Update product (Admin only)
     */
    updateProduct(id: string, updateProductDto: UpdateProductDto): Promise<ProductResponseDto>;
    /**
     * Delete product (Admin only)
     */
    deleteProduct(id: string): Promise<void>;
}
