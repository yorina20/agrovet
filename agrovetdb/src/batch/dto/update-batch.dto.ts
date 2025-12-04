import { PartialType } from '@nestjs/mapped-types';
import { CreateBatchDto } from './create-batch.dto';
import { IsInt, IsOptional, IsString, IsNumber } from 'class-validator';

export class UpdateBatchDto {

  @IsOptional()
  @IsInt()
  productId?: number;

  @IsOptional()
  @IsInt()
  entryDetailId?: number;

  @IsOptional()
  @IsNumber()
  quantity?: number;

  @IsOptional()
  @IsString()
  entry_date?: string;

  @IsOptional()
  @IsString()
  expiration_date?: string | null;
}
