// Body : lit le corps JSON de la requête
// Controller : transforme la classe en contrôleur (reçoit les requêtes HTTP)
// HttpCode : choisit le code de réponse HTTP
// Post : la méthode répond à une requête POST
import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@ApiTags('auth')    // range ces routes dans le groupe "auth" de Swagger
@Controller('auth') // toutes les routes de ce contrôleur commencent par /auth
export class AuthController {
  // Injection du service : le contrôleur DÉLÈGUE le travail au service
  constructor(private authService: AuthService) {}

  // POST /auth/register → inscription
  @Post('register')
  register(@Body() dto: RegisterDto) {
    // @Body() : récupère le JSON envoyé, validé automatiquement grâce au DTO
    return this.authService.register(dto);
  }

  // POST /auth/login → connexion
  @Post('login')
  @HttpCode(200) // un POST renvoie 201 (Created) par défaut ;
                 // ici on ne crée rien → 200 (OK)
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }
}