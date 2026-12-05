import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config'; // lit les variables du .env
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

// La "stratégie" explique à Passport COMMENT vérifier un token JWT
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(config: ConfigService) {
    super({
      // Où chercher le token : en-tête "Authorization: Bearer <token>"
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      // false = les tokens EXPIRÉS sont refusés
      ignoreExpiration: false,
      // Clé secrète pour vérifier la signature (JWT_SECRET du .env)
      secretOrKey: config.getOrThrow<string>('JWT_SECRET'),
    });
  }

  // Appelée seulement si le token est VALIDE
  // Ce qu'elle renvoie devient "req.user" → on saura QUI fait la requête
  validate(payload: { sub: number; email: string }) {
    return { userId: payload.sub, email: payload.email };
  }
}