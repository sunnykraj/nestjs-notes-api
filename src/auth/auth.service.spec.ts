import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { JwtService } from '@nestjs/jwt';
import { PasswordService } from './password.service.js';
import { ConflictException,UnauthorizedException } from '@nestjs/common';
import { vi } from 'vitest';

describe('AuthService', () => {
  let service: AuthService;
  const mockPrismaService = {
    users:{
      findUnique: vi.fn(),
      create: vi.fn()
    }
  }
  const mockPasswordService = {
   hashPassword: vi.fn(),
   verifyPassword:vi.fn()
  }
  const mockJwtService = {
    signAsync:vi.fn()
  }
  beforeEach(async () => {
     vi.resetAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [AuthService,
        {
          provide:PrismaService,
          useValue:mockPrismaService
        },
        {
         provide:PasswordService,
         useValue:mockPasswordService
        },
        {
          provide:JwtService,
          useValue:mockJwtService
        }
      ],
    }).compile();
    service = module.get<AuthService>(AuthService);
  })
  describe('register', () => {
    const registerDto={
      fname:'sunny',lname:'kumar',email:'sunny@gmail.com',password:'12345678'
    }
    it('should register a new user successfully',async()=>{
   mockPrismaService.users.findUnique.mockResolvedValue(null)
   mockPasswordService.hashPassword.mockResolvedValue('hashedPassword123')
   const createUser = {
    id:1,
    fname:'sunny',lname:'kumar',email:'sunny@gmail.com',role:'user'
   }
   mockPrismaService.users.create.mockResolvedValue(createUser)
   const result = await service.register(registerDto)
   expect(result).toEqual({
    message: 'User registered successfully',
        user: createUser
   })  
    expect(mockPrismaService.users.findUnique).toHaveBeenCalledWith(
      {where:{
        email:registerDto.email
      }}
    )
    expect(mockPasswordService.hashPassword).toHaveBeenCalledWith(registerDto.password)
     expect(mockPrismaService.users.create).toHaveBeenCalledWith({
        data: {
          fname: registerDto.fname,
          lname: registerDto.lname,
          email: registerDto.email,
          password: 'hashedPassword123'
        },
        select: {
          id: true,
          fname: true,
          lname: true,
          email: true,
          role: true
        }
      })
    })
    it('throw ConflictException if email already exists', async () => {
      mockPrismaService.users.findUnique.mockResolvedValue({
        id: 1,
        email: registerDto.email,
      })
      await expect(
        service.register(registerDto)
      ).rejects.toThrow(ConflictException);
      expect(mockPasswordService.hashPassword).not.toHaveBeenCalled();
      expect(mockPrismaService.users.create).not.toHaveBeenCalled();
    })
  })
  describe('login', () => {
    const loginDto = {
      email: 'sunny@gmail.com',
      password: '12345678'
    }
    const mockUser = {
      id: 1,
      fname: 'sunny',
      lname: 'kumar',
      email: 'sunny@gmail.com',
      password: 'hashPassword123',
      role: 'user'
    }
    it('login successfully and return access token', async () => {
      mockPrismaService.users.findUnique.mockResolvedValue(mockUser)
      mockPasswordService.verifyPassword.mockResolvedValue( true)
      mockJwtService.signAsync.mockResolvedValue('mock.jwt.token')
      const result = await service.login(loginDto)
      expect(result).toEqual({
        message: 'User Login successfully',
        access_token: 'mock.jwt.token',
        token_type: 'Bearer',
        expires_in: 900
      })
      expect(mockPasswordService.verifyPassword).toHaveBeenCalledWith(
        mockUser.password,
        loginDto.password,
      )
      expect(mockJwtService.signAsync).toHaveBeenCalledWith({
        sub: mockUser.id,
        email: mockUser.email
      })
    })
    it('throw UnauthorizedException if user does not exist', async () => {
      mockPrismaService.users.findUnique.mockResolvedValue(null)
      await expect(
        service.login(loginDto),
      ).rejects.toThrow(UnauthorizedException);
      expect(mockPasswordService.verifyPassword).not.toHaveBeenCalled();
      expect(mockJwtService.signAsync).not.toHaveBeenCalled();
    })
    it('should throw UnauthorizedException if password is incorrect', async () => {
      mockPrismaService.users.findUnique.mockResolvedValue(mockUser)
      mockPasswordService.verifyPassword.mockResolvedValue(false)
      await expect(service.login(loginDto)).rejects.toThrow(UnauthorizedException);
      expect(
        mockJwtService.signAsync,
      ).not.toHaveBeenCalled();
    })
  })
})