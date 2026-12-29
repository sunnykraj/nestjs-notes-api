import { IsNotEmpty, IsOptional, IsString } from "class-validator"

export class UpdateNotesDTO{
    
    @IsNotEmpty()
    @IsString()
    @IsOptional()
    title?:string

    @IsNotEmpty()
    @IsString()
    @IsOptional()
    content?:string
}