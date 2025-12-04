import { IsInt, IsString, IsDateString, ValidateNested, IsArray } from 'class-validator';
import { Type } from 'class-transformer';
import { CreateExitDetailDto } from 'src/exitdetail/dto/create-exitdetail.dto';


export class CreateExitDto {
  @IsInt()
  userId: number; 

  @IsDateString()
  date: string; 

  @IsString()
  reason: string;  

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateExitDetailDto)
  details: CreateExitDetailDto[]; 
}
