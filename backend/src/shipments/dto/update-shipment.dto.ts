import { PartialType } from '@nestjs/swagger';
import { IsEnum, IsOptional } from 'class-validator';
import { CreateShipmentDto } from './create-shipment.dto';
import { EstadoEnvio } from '../entities/shipment.entity';
import { ApiPropertyOptional } from '@nestjs/swagger';

// Extiende el DTO de creación pero con todos los campos opcionales,
// y agrega el campo estado para poder actualizarlo.
export class UpdateShipmentDto extends PartialType(CreateShipmentDto) {
  @ApiPropertyOptional({ enum: EstadoEnvio, example: EstadoEnvio.EN_TRANSITO })
  @IsOptional()
  @IsEnum(EstadoEnvio)
  estado?: EstadoEnvio;
}
