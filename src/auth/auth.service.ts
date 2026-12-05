import {
  ConflictException,     // erreur 409 : la ressource existe déjà
  Injectable,            // permet l'injection de dépendances
  UnauthorizedException, // erreur 401 : non autorisé
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';     // crée et vérifie les tokens JWT
import * as bcrypt from 'bcryptjs';           // hache les mots de passe
import { PrismaService } from '../prisma/prisma.service'; // accès à la base
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  // INJECTION DE DÉPENDANCES : on ne fait pas "new PrismaService()",
  // NestJS nous fournit automatiquement les instances
  constructor(
    private prisma: PrismaService, // pour lire/écrire dans la base
    private jwt: JwtService,       // pour créer les tokens
  ) {}

  // ===== INSCRIPTION =====
  async register(dto: RegisterDto) {
    // 1. Vérifier que l'email n'est pas déjà utilisé
    const existing = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (existing) {
      throw new ConflictException('Cet email est déjà utilisé');
    }

    // 2. Hacher le mot de passe : on ne stocke JAMAIS un mot de passe en clair
    //    10 = "coût" du hachage (plus c'est haut, plus c'est difficile à casser)
    const hash = await bcrypt.hash(dto.password, 10);

    // 3. Créer l'utilisateur dans la table User
    const user = await this.prisma.user.create({
      data: { email: dto.email, password: hash, name: dto.name },
    });

    // 4. Renvoyer un token : l'utilisateur est directement connecté
    return this.signToken(user.id, user.email);
  }

  // ===== CONNEXION =====
  async login(dto: LoginDto) {
    // 1. Chercher l'utilisateur par son email
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    // 2. Comparer le mot de passe reçu avec le hash stocké en base
    //    Message volontairement vague : on ne dit pas si c'est l'email
    //    ou le mot de passe qui est faux (sécurité)
    if (!user || !(await bcrypt.compare(dto.password, user.password))) {
      throw new UnauthorizedException('Email ou mot de passe incorrect');
    }

    // 3. Identifiants corrects → on renvoie un token
    return this.signToken(user.id, user.email);
  }

  // ===== CRÉATION DU TOKEN JWT =====
  // "private" : méthode utilisable seulement à l'intérieur de cette classe
  private async signToken(userId: number, email: string) {
    // Le "payload" = les informations rangées DANS le token
    // "sub" (subject) = l'id de l'utilisateur (convention JWT)
    const accessToken = await this.jwt.signAsync({ sub: userId, email });
    return { accessToken };
  }
}