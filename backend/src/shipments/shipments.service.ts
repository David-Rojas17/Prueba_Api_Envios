import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Shipment } from './entities/shipment.entity';
import { CreateShipmentDto } from './dto/create-shipment.dto';
import { UpdateShipmentDto } from './dto/update-shipment.dto';

@Injectable()
export class ShipmentsService {
  constructor(
    @InjectRepository(Shipment)
    private shipmentsRepository: Repository<Shipment>,
  ) {}

  create(createShipmentDto: CreateShipmentDto) {
    const shipment = this.shipmentsRepository.create(createShipmentDto);
    return this.shipmentsRepository.save(shipment);
  }

  findAll() {
    return this.shipmentsRepository.find();
  }

  async findOne(id: string) {
    const shipment = await this.shipmentsRepository.findOneBy({ id });
    if (!shipment) {
      throw new NotFoundException(`No se encontró el envío con id ${id}`);
    }
    return shipment;
  }

  async update(id: string, updateShipmentDto: UpdateShipmentDto) {
    const shipment = await this.findOne(id);
    Object.assign(shipment, updateShipmentDto);
    return this.shipmentsRepository.save(shipment);
  }

  async remove(id: string) {
    const shipment = await this.findOne(id);
    return this.shipmentsRepository.remove(shipment);
  }
}
