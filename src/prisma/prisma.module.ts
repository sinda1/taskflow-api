// Global : rend le module disponible dans toute l'application
// Module : décorateur qui transforme une classe en module NestJS
import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

// @Global() : pas besoin d'importer PrismaModule dans chaque module
// (auth, tasks...) : PrismaService sera accessible partout
@Global()
@Module({
  // providers : les services DÉCLARÉS dans ce module
  providers: [PrismaService],
  // exports : les services PARTAGÉS avec le reste de l'application
  exports: [PrismaService],
})
export class PrismaModule {}