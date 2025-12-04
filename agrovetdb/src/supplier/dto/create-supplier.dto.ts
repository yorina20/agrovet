import { IsEmail, IsNotEmpty, IsOptional, IsString, Length } from 'class-validator';

export class CreateSupplierDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre del proveedor es obligatorio.' })
  name: string;

  @IsString()
  @Length(11, 11, { message: 'El RUC debe tener exactamente 11 dígitos.' })
  ruc: string;

  @IsString()
  @IsOptional()
  address?: string;

  @IsString()
  @IsOptional()
  phone?: string;

  @IsEmail({}, { message: 'Debe ingresar un correo válido.' })
  @IsOptional()
  email?: string;
}
