// Importe les outils de NestJS :
// - Injectable : permet d'injecter ce service dans d'autres classes
// - OnModuleInit : "interface" qui oblige à écrire onModuleInit()
import { Injectable, OnModuleInit } from '@nestjs/common';

// Importe le client généré par Prisma (créé par "prisma migrate dev")
import { PrismaClient } from '@prisma/client';

// @Injectable() : NestJS pourra fournir ce service automatiquement
// à tous ceux qui le demandent dans leur constructeur
@Injectable()
// "extends PrismaClient" : ce service EST un client Prisma
// → il possède this.user et this.task pour lire/écrire dans la base
export class PrismaService extends PrismaClient implements OnModuleInit {
  // Appelée automatiquement par NestJS au démarrage du module
  async onModuleInit() {
    // Ouvre la connexion à PostgreSQL
    // (l'adresse est lue dans DATABASE_URL du fichier .env)
    await this.$connect();
  }
}
