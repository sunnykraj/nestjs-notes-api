import { IsNotEmpty, IsString } from "class-validator"

export class CreateNotesDTO{
    @IsNotEmpty()
    @IsString()
    title:string
    
    @IsNotEmpty()
    @IsString()
    content:string
}