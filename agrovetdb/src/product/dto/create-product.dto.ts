import { IsNotEmpty, IsString, IsNumber, IsOptional, IsInt, Min } from 'class-validator';

export class CreateProductDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  
  @IsOptional()
  @IsNumber()
  min_stock?: number;

  @IsOptional()
  @IsNumber()
  max_stock?: number;

  @IsOptional()
  @IsString()
  image_url?: string;

  @IsNotEmpty()
  @IsInt()
  subcategory_id: number;

  @IsNotEmpty()
  @IsInt()
  unit_id: number;

  @IsNotEmpty()
  @IsInt()
  cluster_id: number;
}
