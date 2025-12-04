import { IsInt, IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class CreateSubcategoryDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  
  @IsNotEmpty()
  @IsInt()
  categoryId: number;
}
