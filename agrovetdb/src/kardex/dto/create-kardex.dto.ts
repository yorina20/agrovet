import { IsOptional, IsInt } from 'class-validator';

export class CreateKardexDto {
  @IsOptional()
  @IsInt()
  entryDetailId?: number;

  @IsOptional()
  @IsInt()
  exitDetailId?: number;
}
