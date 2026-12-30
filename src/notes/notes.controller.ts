import { Body, Controller,Delete, Get, Param, ParseIntPipe, Patch, Post, UseGuards } from '@nestjs/common';
import { NotesService } from './notes.service.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { CreateNotesDTO } from './dto/create-notes.dto.js';
import { UpdateNotesDTO } from './dto/update-notes.dto.js';
import { CurrentUserId } from '../common/decorators/current-user-id.decorator.js';

@Controller('notes')
@UseGuards(JwtAuthGuard)
export class NotesController {

    constructor(private readonly notesService:NotesService){}

    @Post()
    Create(@CurrentUserId() userId:number,
            @Body() body:CreateNotesDTO){
                console.log(userId);
       return this.notesService.createNote(userId,body)
    }
    @Get()
    findAll(@CurrentUserId() userId:number){
        return this.notesService.findAllNotes(userId)
    }
    @Get(':id')
    findOne(@CurrentUserId() userId:number,
            @Param('id',ParseIntPipe) id:number
){
    return this.notesService.findOne(id,userId)
}
   @Patch(':id')
   Update(@CurrentUserId() userId:number,
   @Param('id',ParseIntPipe) id:number,
          @Body() body:UpdateNotesDTO
){
    return this.notesService.updateNote(id,userId,body)
}
@Delete(':id')
remove(@CurrentUserId() userId:number,@Param('id',ParseIntPipe) id:number){
    return this.notesService.removeOne(id,userId)
}
}
