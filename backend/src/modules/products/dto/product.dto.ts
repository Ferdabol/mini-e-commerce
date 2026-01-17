import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({
    description: 'Product name',
    example: 'Wireless Headphones',
  })
  name: string;

  @ApiProperty({
    description: 'Product description',
    example: 'High-quality wireless headphones with noise cancellation',
  })
  description: string;

  @ApiProperty({
    description: 'Product price in USD',
    example: 99.99,
    type: Number,
  })
  price: number;

  @ApiProperty({
    description: 'Available stock quantity',
    example: 15,
    type: Number,
  })
  stock: number;

  @ApiProperty({
    description: 'Product category',
    example: 'Electronics',
  })
  category: string;

  @ApiProperty({
    description: 'Product image URL',
    example: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
  })
  image: string;
}

export class UpdateProductDto {
  @ApiPropertyOptional({
    description: 'Product name',
    example: 'Wireless Headphones Pro',
  })
  name?: string;

  @ApiPropertyOptional({
    description: 'Product description',
    example: 'Updated description',
  })
  description?: string;

  @ApiPropertyOptional({
    description: 'Product price in USD',
    example: 129.99,
    type: Number,
  })
  price?: number;

  @ApiPropertyOptional({
    description: 'Available stock quantity',
    example: 20,
    type: Number,
  })
  stock?: number;

  @ApiPropertyOptional({
    description: 'Product category',
    example: 'Electronics',
  })
  category?: string;

  @ApiPropertyOptional({
    description: 'Product image URL',
    example: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
  })
  image?: string;
}

export class ProductResponseDto {
  @ApiProperty({
    description: 'Product unique identifier',
    example: 'prod_001',
  })
  id: string;

  @ApiProperty({
    description: 'Product name',
    example: 'Wireless Headphones',
  })
  name: string;

  @ApiProperty({
    description: 'Product description',
    example: 'High-quality wireless headphones with noise cancellation',
  })
  description: string;

  @ApiProperty({
    description: 'Product price in USD',
    example: 99.99,
    type: Number,
  })
  price: number;

  @ApiProperty({
    description: 'Available stock quantity',
    example: 15,
    type: Number,
  })
  stock: number;

  @ApiProperty({
    description: 'Product category',
    example: 'Electronics',
  })
  category: string;

  @ApiProperty({
    description: 'Product image URL',
    example: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
  })
  image: string;

  @ApiProperty({
    description: 'Product creation timestamp',
    example: '2024-01-17T10:00:00Z',
  })
  createdAt: string;

  @ApiPropertyOptional({
    description: 'Product last update timestamp',
    example: '2024-01-17T15:30:00Z',
  })
  updatedAt?: string;
}
