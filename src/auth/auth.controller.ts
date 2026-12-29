import { Controller, Get, Param, Patch, Post,Delete, Body } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.dto/register.dto.js';
import { LoginDTO } from './dto/login.dto.js';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService:AuthService){}
    
    @Post('register')
    registerUser(@Body() body:RegisterDto){
        return this.authService.register(body)
    }

    @Post('login')
    login(@Body() body:LoginDTO){
        return this.authService.login(body)
    }

 
}
