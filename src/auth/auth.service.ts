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
         const hashedPassword =
            await this.passwordService.hashPassword(
                body.password,
            );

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
       
        const user=await this.prisma.users.findUnique({
            where:{
                email:body.email
            }
        })
        if(!user){
            throw new UnauthorizedException('Invalid email or password')
        }
console.log("user is found")
        const isPassword= await this.passwordService.verifyPassword(user.password,body.password)
        if(!isPassword){
            throw new UnauthorizedException('Invalid email or password')
        }
        console.log("password is verfiy")
        const payload = {
            sub:user.id,
            email:user.email
        }
        const accessToken = await this.jwtService.signAsync(payload)
       return {
        message:'User Login successfully',
        access_token:accessToken,
        token_type:'Bearer',
        expires_in:900
       }
       
    }
    
    // to get the all the note for the given access token
    getAllNote():string{
        return "we return all the Notes"
    }

    // to write the note on db
    createNote():string{
        return "created the note successfully"
    }

    // return all the note with the give id
    getAllNotesId():string{
        return "we return all the note with Id"
    }

    // update the notes with the passed token 
    updateNote():string{
        return "update the note successfully"
    }
 // delete the notes with pass id
    deleteNote():string{
        return "delete the notes with the passed id"
    }
}
