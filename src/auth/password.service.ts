import { Injectable, InternalServerErrorException } from "@nestjs/common";
import * as argon2 from 'argon2';

@Injectable()
export class PasswordService{
    async hashPassword(password:string): Promise<string>{
       try{
         return await argon2.hash(password,{type:argon2.argon2id})
       }catch(error){
         throw new InternalServerErrorException('Unable to hash the password')
       }
    }
    async verifyPassword(hashedPassword:string,plainPassword:string):Promise<boolean>{
        try{
            return await argon2.verify(hashedPassword,plainPassword)
        }catch(error){
            throw new InternalServerErrorException('Unable to verify password')
        }
    }
}