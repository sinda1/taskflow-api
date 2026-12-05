import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

// bootstrap = fonction de DÉMARRAGE de l'application
async function bootstrap() {
  // Crée l'application NestJS à partir du module racine
  const app = await NestFactory.create(AppModule);

  // ===== VALIDATION GLOBALE =====
  // Vérifie automatiquement toutes les données reçues grâce aux DTO
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,            // supprime les champs non prévus dans le DTO
      forbidNonWhitelisted: true, // ...et renvoie une erreur 400 s'il y en a
      transform: true,            // convertit les types (ex : "5" → 5)
    }),
  );

  // ===== DOCUMENTATION SWAGGER =====
  const config = new DocumentBuilder()
    .setTitle('TaskFlow API')                      // titre affiché
    .setDescription('API REST de gestion de tâches')
    .setVersion('1.0')
    .addBearerAuth() // ajoute le bouton "Authorize" pour coller le token JWT
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document); // accessible sur /api

  // ===== DÉMARRAGE =====
  // Port lu dans la variable PORT (production), sinon 3000 (local)
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();