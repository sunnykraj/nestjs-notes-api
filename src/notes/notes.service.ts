import { Injectable,NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateNotesDTO } from './dto/create-notes.dto.js';
import { UpdateNotesDTO } from './dto/update-notes.dto.js';

@Injectable()
export class NotesService {
constructor(
    private readonly prismaService:PrismaService
){}

async findAllNotes(userId:number){
    console.log('find the all notes')
return this.prismaService.notes.findMany({
    where:{
        userId
    }
})
}
async createNote(userId:number,body:CreateNotesDTO){
    return this.prismaService.notes.create({
        data:{
            title:body.title,
            content:body.content,
           userId
        }
    })
}
async findOne(id:number,userId:number){
    const note=await this.prismaService.notes.findFirst({
        where:{
            id,userId
        }
    })
    if(!note){
        throw new NotFoundException('Note Not Found')
    }
    return note
}
async updateNote(id:number,userId:number,body:UpdateNotesDTO){
   const result = await this.prismaService.notes.updateMany({
    where:{
        id,userId
    },
    data:{
        ...(body.title!==undefined && {title:body.title}),
        ...(body.content!==undefined && {content:body.content})
    }
   })
   if(result.count===0){
    throw new NotFoundException('Note Not Found')
   }
   return this.findOne(id,userId)
}
 async removeOne(id:number,userId:number){
    const result = await this.prismaService.notes.deleteMany({
        where:{
            id,userId
        }
    })
    if(result.count==0){
        throw new NotFoundException('Note Not Found')
    }
    return{
        message:"Note is delete successfully"
    }
 }
}
