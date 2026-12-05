import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtStrategy } from './jwt.strategy';

@Module({
  imports: [
    // Active Passport (bibliothèque d'authentification)
    PassportModule,
    // Configure le JWT. "registerAsync" + "useFactory" : la configuration
    // est créée APRÈS le chargement du .env (pour lire JWT_SECRET)
    JwtModule.registerAsync({
      inject: [ConfigService], // on demande le service de configuration
      useFactory: (config: ConfigService) => ({
        // Clé secrète qui SIGNE les tokens ; getOrThrow = erreur si absente du .env
        secret: config.getOrThrow<string>('JWT_SECRET'),
        // Durée de validité du token : 1 heure
        signOptions: { expiresIn: '1h' },
      }),
    }),
  ],
  controllers: [AuthController],          // les routes /auth/...
  providers: [AuthService, JwtStrategy],  // la logique + la vérification des tokens
})
export class AuthModule {}