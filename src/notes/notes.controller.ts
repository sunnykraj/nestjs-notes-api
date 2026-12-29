import { Body, Controller,Delete, Get, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { NotesService } from './notes.service.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import type { AuthenticatedRequest } from '../auth/jwt-auth.guard.js';
import { CreateNotesDTO } from './dto/create-notes.dto.js';
import { UpdateNotesDTO } from './dto/update-notes.dto.js';

@Controller('notes')
@UseGuards(JwtAuthGuard)
export class NotesController {

    constructor(private readonly notesService:NotesService){}

    @Post()
    Create(@Req() req:AuthenticatedRequest,
            @Body() body:CreateNotesDTO){
       return this.notesService.createNote(req.user.id,body)
    }
    @Get()
    findAll(@Req() req:AuthenticatedRequest){
        return this.notesService.findAllNotes(req.user.id)
    }
    @Get(':id')
    findOne(@Req() req:AuthenticatedRequest,
            @Param('id',ParseIntPipe) id:number
){
    return this.notesService.findOne(id,req.user.id)
}
   @Patch(':id')
   Update(@Req() req:AuthenticatedRequest,@Param('id',ParseIntPipe) id:number,
          @Body() body:UpdateNotesDTO
){
    return this.notesService.updateNote(id,req.user.id,body)
}
@Delete(':id')
remove(@Req() req:AuthenticatedRequest,@Param('id',ParseIntPipe) id:number){
    return this.notesService.removeOne(id,req.user.id)
}
}
