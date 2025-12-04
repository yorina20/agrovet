import { IsNotEmpty, IsNumber, IsOptional, IsDateString, Min, IsInt } from 'class-validator';

export class CreateBatchDto {
  @IsNotEmpty()
  @IsInt()
  productId: number;

  @IsNotEmpty()
  @IsNumber()
  @Min(0.000001)
  quantity: number; // Stock inicial del lote

  @IsNotEmpty()
  @IsDateString()
  entry_date: Date;

  @IsOptional()
  @IsDateString()
  expiration_date?: Date | null; // Solo para productos con fecha de vencimiento
}
