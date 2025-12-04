import { IsNotEmpty, IsString } from 'class-validator';

export class CreateRoleDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre del rol es obligatorio.' })
  name: string;

  @IsString()
  @IsNotEmpty({ message: 'La descripción es obligatoria.' })
  description: string;
}
