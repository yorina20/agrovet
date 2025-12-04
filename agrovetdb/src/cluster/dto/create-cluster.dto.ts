import { IsNotEmpty, IsString, IsOptional } from 'class-validator';

export class CreateClusterDto {
  @IsNotEmpty()
  @IsString()
  code: string;

  @IsNotEmpty()
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsNotEmpty()
  @IsString()
  unit_base: string;
}
