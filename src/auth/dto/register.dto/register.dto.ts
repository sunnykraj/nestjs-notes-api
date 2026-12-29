import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, MinLength } from "class-validator"
export enum UserRole{
    User='user',
    Normal_User='Normal_user'
}

export class RegisterDto {
    
    @IsString()
    @IsNotEmpty()
    fname:string

    @IsString()
    @IsNotEmpty()
    lname:string

    @IsString()
    @IsNotEmpty()
    @IsEmail()
    email:string

    @IsString()
    @IsNotEmpty()
    @MinLength(8)
    password:string

    @IsOptional()
    @IsEnum(UserRole)
    role?:UserRole
}
