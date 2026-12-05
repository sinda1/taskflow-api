import { Module } from '@nestjs/common';
// ConfigModule : lit le fichier .env et rend ses variables accessibles
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';

// Le module RACINE : il assemble tous les modules de l'application
@Module({
  imports: [
    // Charge le fichier .env ; isGlobal: true = disponible partout
    ConfigModule.forRoot({ isGlobal: true }),
    // Connexion à la base de données (module global)
    PrismaModule,
  ],
  // Contrôleurs : reçoivent les requêtes HTTP
  controllers: [AppController],
  // Providers : services contenant la logique
  providers: [AppService],
})
export class AppModule {}
