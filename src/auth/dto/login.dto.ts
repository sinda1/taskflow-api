import { IsEmail, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

// Forme des données attendues pour la CONNEXION
export class LoginDto {
  @ApiProperty({ example: 'sinda@example.com' })
  @IsEmail() // doit être un email valide
  email!: string;

  @ApiProperty({ example: 'motdepasse123' })
  @IsString() // doit être du texte
  password!: string;
}