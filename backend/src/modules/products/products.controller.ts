import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Query,
  HttpCode,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
  ApiBody,
} from '@nestjs/swagger';
import { ProductsService } from './products.service';
import {
  CreateProductDto,
  UpdateProductDto,
  ProductResponseDto,
} from './dto/product.dto';

@ApiTags('Products')
@Controller('api/products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  /**
   * Get all products with optional filtering
   */
  @Get()
  @ApiOperation({
    summary: 'Get all products',
    description: 'Retrieve a list of all available products with optional filtering by category or search term',
  })
  @ApiQuery({
    name: 'category',
    required: false,
    description: 'Filter products by category',
    example: 'Electronics',
  })
  @ApiQuery({
    name: 'search',
    required: false,
    description: 'Search products by name or description',
    example: 'headphones',
  })
  @ApiResponse({
    status: 200,
    description: 'Products retrieved successfully',
    type: [ProductResponseDto],
  })
  @ApiResponse({
    status: 500,
    description: 'Internal server error',
  })
  async getAllProducts(
    @Query('category') category?: string,
    @Query('search') search?: string,
  ) {
    return await this.productsService.getAllProducts(category, search);
  }

  /**
   * Get single product by ID
   */
  @Get(':id')
  @ApiOperation({
    summary: 'Get product by ID',
    description: 'Retrieve a specific product by its unique identifier',
  })
  @ApiParam({
    name: 'id',
    description: 'Product unique identifier',
    example: 'prod_001',
  })
  @ApiResponse({
    status: 200,
    description: 'Product retrieved successfully',
    type: ProductResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Product not found',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal server error',
  })
  async getProduct(@Param('id') id: string) {
    return await this.productsService.getProduct(id);
  }

  /**
   * Create new product (Admin only)
   */
  @Post()
  @HttpCode(201)
  @ApiOperation({
    summary: 'Create new product',
    description: 'Create a new product in the inventory (Admin only)',
  })
  @ApiBody({
    type: CreateProductDto,
    description: 'Product data to create',
  })
  @ApiResponse({
    status: 201,
    description: 'Product created successfully',
    type: ProductResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid product data provided',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal server error',
  })
  async createProduct(@Body() createProductDto: CreateProductDto) {
    return await this.productsService.createProduct(createProductDto);
  }

  /**
   * Update product (Admin only)
   */
  @Put(':id')
  @ApiOperation({
    summary: 'Update product',
    description: 'Update an existing product by ID (Admin only)',
  })
  @ApiParam({
    name: 'id',
    description: 'Product unique identifier',
    example: 'prod_001',
  })
  @ApiBody({
    type: UpdateProductDto,
    description: 'Fields to update',
  })
  @ApiResponse({
    status: 200,
    description: 'Product updated successfully',
    type: ProductResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid product data provided',
  })
  @ApiResponse({
    status: 404,
    description: 'Product not found',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal server error',
  })
  async updateProduct(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
  ) {
    return await this.productsService.updateProduct(id, updateProductDto);
  }

  /**
   * Delete product (Admin only)
   */
  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({
    summary: 'Delete product',
    description: 'Delete a product from inventory (Admin only)',
  })
  @ApiParam({
    name: 'id',
    description: 'Product unique identifier',
    example: 'prod_001',
  })
  @ApiResponse({
    status: 204,
    description: 'Product deleted successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Product not found',
  })
  @ApiResponse({
    status: 500,
    description: 'Internal server error',
  })
  async deleteProduct(@Param('id') id: string) {
    return await this.productsService.deleteProduct(id);
  }
}

