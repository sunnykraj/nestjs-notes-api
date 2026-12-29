import {  Injectable,ConflictException,UnauthorizedException } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto/register.dto.js';
import { PasswordService } from './password.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { LoginDTO } from './dto/login.dto.js';
import { JwtService } from '@nestjs/jwt';


@Injectable()
export class AuthService {

  
    constructor(
        private readonly passwordService: PasswordService,
        private readonly prisma: PrismaService,
        private readonly jwtService:JwtService
    ) {}
    // to create the user in database
    async register( body:RegisterDto){
        //checking the user is already exits in the db
      const existingUser = await this.prisma.users.findUnique({
            where: {
                email: body.email,
            },
        });
         if (existingUser) {
            throw new ConflictException(
                'Email already registered',
            );
        }
        //changing the plain text to hashed password
         const hashedPassword =
            await this.passwordService.hashPassword(
                body.password,
            );
         // adding the user to the db
            const user = await this.prisma.users.create({
            data: {
                fname: body.fname,
                lname: body.lname,
                email: body.email,
                password: hashedPassword,
            },

            select: {
                id: true,
                fname: true,
                lname: true,
                email: true,
                role: true,
            },
        });
        return {
            message: 'User registered successfully',
            user,
        };
    }

    //login user using the access token
   async login(body:LoginDTO):Promise<any>{
    console.log("started the login function")
       //find the user with the give email
        const user=await this.prisma.users.findUnique({
            where:{
                email:body.email
            }
        })
        //checking user and if found then throw an error
        if(!user){
            throw new UnauthorizedException('Invalid email or password')
        }
        console.log("user is found")
        //cheking the password is correct or not
        const isPassword= await this.passwordService.verifyPassword(user.password,body.password)
        if(!isPassword){
            throw new UnauthorizedException('Invalid email or password')
        }
        console.log("password is verfiy")
        const payload = {
            sub:user.id,
            email:user.email
        }
        // generating the access token
        const accessToken = await this.jwtService.signAsync(payload)
       return {
        message:'User Login successfully',
        access_token:accessToken,
        token_type:'Bearer',
        expires_in:900
       }
       
    }
}
