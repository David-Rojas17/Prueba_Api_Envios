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
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateShipmentDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const create_shipment_dto_1 = require("./create-shipment.dto");
const shipment_entity_1 = require("../entities/shipment.entity");
const swagger_2 = require("@nestjs/swagger");
// Extiende el DTO de creación pero con todos los campos opcionales,
// y agrega el campo estado para poder actualizarlo.
class UpdateShipmentDto extends (0, swagger_1.PartialType)(create_shipment_dto_1.CreateShipmentDto) {
}
exports.UpdateShipmentDto = UpdateShipmentDto;
__decorate([
    (0, swagger_2.ApiPropertyOptional)({ enum: shipment_entity_1.EstadoEnvio, example: shipment_entity_1.EstadoEnvio.EN_TRANSITO }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(shipment_entity_1.EstadoEnvio),
    __metadata("design:type", String)
], UpdateShipmentDto.prototype, "estado", void 0);
//# sourceMappingURL=update-shipment.dto.js.map