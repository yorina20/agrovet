import { IsDateString, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateEntryDetailDto {
  @IsNotEmpty()
  @IsInt()
  productId: number;

  @IsNotEmpty()
  @IsInt()
  @Min(1)
  quantity: number;

  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  unit_price: number;

  @IsOptional()
  @IsNumber()
  purchase_price?: number; // opcional, según tu entity

  @IsOptional()
  @IsDateString()
  expiration_date?: string;

  @IsNotEmpty()
  @IsString()
  storage_location: string;
}
