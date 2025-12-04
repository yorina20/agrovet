import { IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CreateUnitDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  abbreviation: string;

  @IsNotEmpty()
  @IsNumber()
  @Min(1)
  content_quantity: number;
}
