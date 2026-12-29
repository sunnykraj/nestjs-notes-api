import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { ConfigModule } from '@nestjs/config';
import { NotesModule } from './notes/notes.module.js';


export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
     ConfigModule.forRoot({
            isGlobal: true,
        }),
    AuthModule,PrismaModule, NotesModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
