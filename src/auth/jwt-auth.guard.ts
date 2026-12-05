import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

// GUARD (garde) : un "vigile" placé devant une route
// Il laisse passer UNIQUEMENT les requêtes avec un token JWT valide
// (sinon il renvoie automatiquement une erreur 401 Unauthorized)
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}