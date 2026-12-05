// Décorateurs de VALIDATION (vérifient les données reçues)
import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator';
// Décorateurs de DOCUMENTATION (affichés dans Swagger)
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

// Forme des données attendues pour l'INSCRIPTION
export class RegisterDto {
  @ApiProperty({ example: 'sinda@example.com' }) // exemple dans Swagger
  @IsEmail() // refuse (erreur 400) si ce n'est pas un email valide
  email!: string; // "!" : on promet à TypeScript que la valeur sera remplie

  @ApiProperty({ example: 'motdepasse123', minLength: 8 })
  @IsString()   // doit être du texte
  @MinLength(8) // au moins 8 caractères
  password!: string;

  @ApiPropertyOptional({ example: 'Sinda' })
  @IsOptional() // champ facultatif
  @IsString()
  name?: string; // "?" : peut être absent
}