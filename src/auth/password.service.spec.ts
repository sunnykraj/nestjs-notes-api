import { Test, TestingModule } from '@nestjs/testing';
import { InternalServerErrorException } from '@nestjs/common';
import { describe, it, expect, beforeEach } from 'vitest';
import { PasswordService } from './password.service.js';

describe('PasswordService', () => {
  let service: PasswordService;

  beforeEach(async () => {
    const module: TestingModule =
      await Test.createTestingModule({
        providers: [PasswordService]
      }).compile()
    service = module.get<PasswordService>(PasswordService);
  })

  describe('hashPassword', () => {
    it('hash the password successfully', async () => {
      const password = '12345678'
      const hashedPassword = await service.hashPassword(password)
      expect(hashedPassword).toBeDefined()
      expect(hashedPassword).not.toBe(password)
      expect(hashedPassword).toMatch(/^\$argon2id\$/)
    })
    it('generate different hashes for the same password', async () => {
      const password = '12345678'
      const hash1 = await service.hashPassword(password)
      const hash2 = await service.hashPassword(password)
      expect(hash1).not.toBe(hash2)
    })
  })
  describe('verifyPassword', () => {
    it('return true for the correct password', async () => {
      const password = '12345678'
      const hashedPassword = await service.hashPassword(password)
      const result = await service.verifyPassword(
        hashedPassword,
        password
      )
      expect(result).toBe(true)
    })
    it('return false for an incorrect password', async () => {
      const password = '12345678'
      const hashedPassword = await service.hashPassword(password)
      const result = await service.verifyPassword(
        hashedPassword,
        'Password@123'
      )
      expect(result).toBe(false)
    })
  })
  describe('Error Handling', () => {
    it('throw InternalServerErrorException when hashing failed', async () => {
      await expect(
        service.hashPassword(null as unknown as string),
      ).rejects.toThrow(InternalServerErrorException)
    })
    it('throw InternalServerErrorException when verification failed', async () => {
      await expect(
        service.verifyPassword(
          'invalidhashPassword',
          'Password@123'
        ),
      ).rejects.toThrow(InternalServerErrorException)
    })
  })
})