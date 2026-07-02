import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Permite que el frontend (en otro puerto) consuma la API
  app.enableCors();

  // Valida automáticamente los DTOs de entrada
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  // Documentación de la API con Swagger
  const config = new DocumentBuilder()
    .setTitle('Kargoru - API de Envíos')
    .setDescription('API para el registro y trazabilidad de envíos de paquetes')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`Backend corriendo en http://localhost:${port}`);
}
bootstrap();
