import { Test, TestingModule } from '@nestjs/testing';
import { NotesService } from './notes.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { NotFoundException } from '@nestjs/common';
import { vi } from 'vitest';

describe('NotesService', () => {
  let service: NotesService;
  const mockPrismaService = {
    notes:{
      findMany:vi.fn(),
      create:vi.fn(),
      findFirst:vi.fn(),
      updateMany:vi.fn(),
      deleteMany:vi.fn()
    }
  }
  const userId = 1;
  const noteId = 5;
  const mockNote = {
    id: noteId,
    title: 'My First Note',
    content: 'Learning NestJS ',
    userId,
  }
  beforeEach(async () => {
    vi.resetAllMocks()
    const module: TestingModule = await Test.createTestingModule({
      providers: [NotesService,
        {provide:PrismaService,
          useValue:mockPrismaService
        }
      ],
    }).compile();
    service = module.get<NotesService>(NotesService)
  })
describe('findAllNotes', () => {
    it('should return all notes with given access token', async () => {
      mockPrismaService.notes.findMany.mockResolvedValue([mockNote])
      const result = await service.findAllNotes(userId);
      expect(result).toEqual([mockNote])
      expect(mockPrismaService.notes.findMany).toHaveBeenCalledWith({
        where: {
          userId
        }
      })
    })
    it('return an empty array when user has no notes', async () => {
      mockPrismaService.notes.findMany.mockResolvedValue([]);
      const result = await service.findAllNotes(userId);
      expect(result).toEqual([]);
    })
  })
describe('createNote',()=>{
it('create the note',async()=>{
  const createDto={
    title:'My First Note',content:'Learning NestJS testing'
  }
  mockPrismaService.notes.create.mockResolvedValue(mockNote)
  const result = await service.createNote(userId,createDto)
  expect(result).toEqual(mockNote)
  expect(mockPrismaService.notes.create).toHaveBeenCalledWith({
    data: {
          title: createDto.title,
          content: createDto.content,
          userId
        }
     })
   })
})
describe('findOne', () => {
    it('return a note with given userId and noteId', async () => {
      mockPrismaService.notes.findFirst.mockResolvedValue(mockNote)
      const result = await service.findOne(
        noteId,
        userId
      )
      expect(result).toEqual(mockNote)
      expect(mockPrismaService.notes.findFirst).toHaveBeenCalledWith({
        where: {
          id: noteId,
          userId,
        }
      })
    })
    it('NotFoundException if note does not found', async () => {
      mockPrismaService.notes.findFirst.mockResolvedValue(null)
      await expect(service.findOne(noteId, userId),
      ).rejects.toThrow(NotFoundException);
    })
  })
describe('updateNote', () => {
    it('should update a note successfully', async () => {
      const updateDto = {
        title: 'Updated Note',
        content: 'Updated content'
      }
      const updatedNote = {
        ...mockNote,
        ...updateDto
      }
      mockPrismaService.notes.updateMany.mockResolvedValue({count: 1})
      mockPrismaService.notes.findFirst.mockResolvedValue(updatedNote)
      const result = await service.updateNote(
        noteId,
        userId,
        updateDto
      )
      expect(result).toEqual(updatedNote)
      expect(mockPrismaService.notes.updateMany).toHaveBeenCalledWith({
        where: {
          id: noteId,
          userId,
        },
        data: {
          title: updateDto.title,
          content: updateDto.content,
        }
      })
    })
    it('should throw NotFoundException if note is not found', async () => {
      mockPrismaService.notes.updateMany.mockResolvedValue({count: 0})
      await expect(
        service.updateNote(noteId, userId, {
          title: 'Updated Note',
        })
      ).rejects.toThrow(NotFoundException)
      expect(mockPrismaService.notes.findFirst).not.toHaveBeenCalled()
    })
  })
  describe('removeOne', () => {
    it('delete a note', async () => {
      mockPrismaService.notes.deleteMany.mockResolvedValue({count: 1})
      const result = await service.removeOne(
        noteId,
        userId,
      )
      expect(result).toEqual({
        message: 'Note is delete successfully'
      })
      expect(mockPrismaService.notes.deleteMany).toHaveBeenCalledWith({
        where: {
          id: noteId,
          userId,
        }
      })
    })
    it('throw NotFoundException if note does not found', async () => {
      mockPrismaService.notes.deleteMany.mockResolvedValue({count: 0})
      await expect(
        service.removeOne(noteId, userId),
      ).rejects.toThrow(NotFoundException);
    })
  })
})