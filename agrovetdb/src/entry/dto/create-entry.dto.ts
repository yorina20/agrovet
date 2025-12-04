import { IsNotEmpty, IsInt, IsDateString, ValidateNested, IsArray, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';
import { CreateEntryDetailDto } from 'src/entrydetail/dto/create-entrydetail.dto';

export class CreateEntryDto {
  @IsNotEmpty()
  @IsInt()
  supplierId: number;

  @IsNotEmpty()
  @IsInt()
  userId: number;

  @IsNotEmpty()
  @IsDateString()
  entryDate: string; // antes era date

  @IsOptional()
  @IsString()
  documentType?: string; // factura, DUÍA, boleta

  @IsOptional()
  @IsString()
  referralGuide?: string; // guía de remisión

  @IsOptional()
  @IsString()
  documentNumber?: string; // número del documento

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateEntryDetailDto)
  details: CreateEntryDetailDto[];
}
