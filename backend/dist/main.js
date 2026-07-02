"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    // Permite que el frontend (en otro puerto) consuma la API
    app.enableCors();
    // Valida automáticamente los DTOs de entrada
    app.useGlobalPipes(new common_1.ValidationPipe({ whitelist: true, transform: true }));
    // Documentación de la API con Swagger
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Kargoru - API de Envíos')
        .setDescription('API para el registro y trazabilidad de envíos de paquetes')
        .setVersion('1.0')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api', app, document);
    const port = process.env.PORT || 3000;
    await app.listen(port);
    console.log(`Backend corriendo en http://localhost:${port}`);
}
bootstrap();
//# sourceMappingURL=main.js.map