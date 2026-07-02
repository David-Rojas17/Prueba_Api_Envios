"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShipmentsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const shipment_entity_1 = require("./entities/shipment.entity");
let ShipmentsService = class ShipmentsService {
    constructor(shipmentsRepository) {
        this.shipmentsRepository = shipmentsRepository;
    }
    create(createShipmentDto) {
        const shipment = this.shipmentsRepository.create(createShipmentDto);
        return this.shipmentsRepository.save(shipment);
    }
    findAll() {
        return this.shipmentsRepository.find();
    }
    async findOne(id) {
        const shipment = await this.shipmentsRepository.findOneBy({ id });
        if (!shipment) {
            throw new common_1.NotFoundException(`No se encontró el envío con id ${id}`);
        }
        return shipment;
    }
    async update(id, updateShipmentDto) {
        const shipment = await this.findOne(id);
        Object.assign(shipment, updateShipmentDto);
        return this.shipmentsRepository.save(shipment);
    }
    async remove(id) {
        const shipment = await this.findOne(id);
        return this.shipmentsRepository.remove(shipment);
    }
};
exports.ShipmentsService = ShipmentsService;
exports.ShipmentsService = ShipmentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(shipment_entity_1.Shipment)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ShipmentsService);
//# sourceMappingURL=shipments.service.js.map