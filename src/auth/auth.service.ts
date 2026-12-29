import {  Injectable,ConflictException } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto/register.dto.js';
import { PasswordService } from './password.service.js';
import { PrismaService } from '../prisma/prisma.service.js';


@Injectable()
export class AuthService {

  
    constructor(
        private passwordService: PasswordService,
        private prisma: PrismaService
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
    login():string{
        return "user is successfully login"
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
