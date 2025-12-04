import { IsNotEmpty, IsInt, IsNumber, Min, IsOptional } from 'class-validator';

export class CreateExitDetailDto {
  @IsNotEmpty()
  @IsInt()
  exitId: number;

  @IsNotEmpty()
  @IsInt()
  productId: number;

  @IsOptional()
  @IsInt()
  batchId?: number;

  @IsNotEmpty()
  @IsNumber()
  @Min(0.000001)
  quantity: number;   

  @IsNotEmpty()
  @IsNumber()
  purchase_price: number;

  @IsNotEmpty()
  @IsNumber()
  unit_price: number;

  @IsNotEmpty()
  @IsNumber()
  subtotal: number;

   @IsOptional()
  @IsNumber()
  originalBatchId?: number; 
}
