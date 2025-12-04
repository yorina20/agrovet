import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
  IsInt,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio.' })
  first_name: string;

  @IsString()
  @IsNotEmpty({ message: 'El apellido es obligatorio.' })
  last_name: string;

  @IsString()
  @IsOptional()
  phone?: string;

  @IsEmail({}, { message: 'Debe ingresar un correo válido.' })
  email: string;

  @IsString()
  @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres.' })
  password: string;

  @Type(() => Number)
  @IsInt({ message: 'El ID de rol debe ser un número.' })
  @IsNotEmpty({ message: 'El rol es obligatorio.' })
  roleId: number;
}
