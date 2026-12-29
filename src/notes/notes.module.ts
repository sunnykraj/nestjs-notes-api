import { Module } from '@nestjs/common';
import { NotesController } from './notes.controller.js';
import { NotesService } from './notes.service.js';
import { PrismaModule } from '../prisma/prisma.module.js';
import { AuthModule } from '../auth/auth.module.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';

@Module({
  imports:[PrismaModule,AuthModule],
  controllers: [NotesController],
  providers: [NotesService,JwtAuthGuard]
})
export class NotesModule {}
