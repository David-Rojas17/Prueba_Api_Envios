import { IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateShipmentDto {
  @ApiProperty({ example: 'Bogotá' })
  @IsString()
  @IsNotEmpty()
  origen: string;

  @ApiProperty({ example: 'Medellín' })
  @IsString()
  @IsNotEmpty()
  destino: string;

  @ApiProperty({ example: 'Juan Pérez' })
  @IsString()
  @IsNotEmpty()
  remitente: string;

  @ApiProperty({ example: 'María Gómez' })
  @IsString()
  @IsNotEmpty()
  destinatario: string;

  @ApiProperty({ example: 5.5 })
  @IsNumber()
  @IsPositive()
  peso_kg: number;

  @ApiPropertyOptional({ example: 'Caja con documentos' })
  @IsOptional()
  @IsString()
  descripcion?: string;
}
