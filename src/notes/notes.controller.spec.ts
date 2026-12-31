import { Test, TestingModule } from '@nestjs/testing';
import { NotesController } from './notes.controller.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { NotesService } from './notes.service.js';
import { vi } from 'vitest';
import { NotFoundException } from '@nestjs/common';

describe('NotesController', () => {
  let controller: NotesController;
  const mockNotesService={
    findAllNotes:vi.fn(),
    createNote:vi.fn(),
    findOne:vi.fn(),
    updateNote:vi.fn(),
    removeOne:vi.fn()
  }
  const userId = 1
  const noteId = 5
  const mockNote = {
    id: noteId,
    title: 'My First Note',
    content: 'Learning NestJS testing',
    userId
  }
  beforeEach(async () => {
    vi.resetAllMocks()
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotesController],
      providers:[
        {provide:NotesService,
        useValue:mockNotesService
        }]
    }).overrideGuard(JwtAuthGuard).useValue({canActivate:vi.fn().mockReturnValue(true)}).compile();
    controller = module.get<NotesController>(NotesController);
  })
describe('Create', () => {
    it('should create a note successfully', async () => {
      const createDto = {
        title: 'My First Note',
        content: 'Learning NestJS testing'
      }
      mockNotesService.createNote.mockResolvedValue(mockNote)
      const result = await controller.Create(
        userId,
        createDto
      )
      expect(result).toEqual(mockNote)
      expect(mockNotesService.createNote).toHaveBeenCalledWith(userId, createDto)
      expect(mockNotesService.createNote).toHaveBeenCalledTimes(1)
    })
  })
  describe('findAll', () => {
    it('should return all notes belonging to a user', async () => {
      mockNotesService.findAllNotes.mockResolvedValue([mockNote])
      const result = await controller.findAll(userId)
      expect(result).toEqual([mockNote])
      expect(mockNotesService.findAllNotes).toHaveBeenCalledWith(userId)
    })
    it('should return an empty array if user has no notes', async () => {
      mockNotesService.findAllNotes.mockResolvedValue([])
      const result = await controller.findAll(userId)
      expect(result).toEqual([])
    })
  })
  describe('findOne', () => {
    it('should return a specific note', async () => {
      mockNotesService.findOne.mockResolvedValue(mockNote)
      const result = await controller.findOne(
        userId,
        noteId
      )
      expect(result).toEqual(mockNote)
      expect(mockNotesService.findOne).toHaveBeenCalledWith(noteId, userId)
    })
    it('should throw NotFoundException if note does not exist', async () => {
      mockNotesService.findOne.mockRejectedValue(
        new NotFoundException('Note Not Found')
      )
      await expect(controller.findOne(userId, noteId)
      ).rejects.toThrow(NotFoundException)
    })
  })
  describe('Update', () => {
    it('should update a note successfully', async () => {
      const updateDto = {
        title: 'Updated Note',
        content: 'Updated content'
      }
      const updatedNote = {
        ...mockNote,
        ...updateDto
      }
      mockNotesService.updateNote.mockResolvedValue(
        updatedNote,
      )
      const result = await controller.Update(
        userId,
        noteId,
        updateDto
      )
      expect(result).toEqual(updatedNote)
      expect(mockNotesService.updateNote).toHaveBeenCalledWith(
        noteId,
        userId,
        updateDto,
      )
    })
    it('should throw NotFoundException if note is not found', async () => {
      mockNotesService.updateNote.mockRejectedValue(
        new NotFoundException('Note Not Found')
      )
      await expect(
        controller.Update(userId, noteId, {
          title: 'Updated Note'
        })
      ).rejects.toThrow(NotFoundException);
    })
  })
  describe('remove', () => {
    it('should delete a note successfully', async () => {
      const expectedResponse = {
        message: 'Note is delete successfully'
      }
      mockNotesService.removeOne.mockResolvedValue(expectedResponse)
      const result = await controller.remove(
        userId,
        noteId,
      )
      expect(result).toEqual(expectedResponse);
      expect(mockNotesService.removeOne).toHaveBeenCalledWith(noteId, userId)
    })
    it('should throw NotFoundException if note does not exist', async () => {
      mockNotesService.removeOne.mockRejectedValue(
        new NotFoundException('Note Not Found'),
      )
      await expect(
        controller.remove(userId, noteId),
      ).rejects.toThrow(NotFoundException)
    })
  })
})