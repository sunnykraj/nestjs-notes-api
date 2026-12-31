import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { vi } from 'vitest';

describe('AuthController', () => {
  let controller: AuthController;
  const mockAuthService = {
    register:vi.fn(),
    login:vi.fn()
  }
  beforeEach(async () => {
    vi.resetAllMocks()
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers:[
        {provide:AuthService,
          useValue:mockAuthService
        }
      ]
    }).compile();
    controller = module.get<AuthController>(AuthController)
  })
 describe('registerUser', () => {
    const registerDto = {
      fname: 'sunny',
      lname: 'kumar',
      email: 'sunny@gmail.com',
      password: '12345678',
    }
    it('register user successfully', async () => {
      const expectedResponse = {
        message: 'User registered successfully',
        user: {
          id: 1,
          fname: 'sunny',
          lname: 'kumar',
          email: 'sunny@gmail.com',
          role: 'user',
        },
      }
      mockAuthService.register.mockResolvedValue(
        expectedResponse,
      )
      const result = await controller.registerUser(registerDto)
      expect(mockAuthService.register).toHaveBeenCalledWith(
        registerDto,
      )
      expect(mockAuthService.register).toHaveBeenCalledTimes(1);
      expect(result).toEqual(expectedResponse);
    })
  })
describe('login', () => {
    const loginDto = {
      email: 'sunny@gmail.com',
      password: '12345678',
    }
    it('user login successfully', async () => {
      const expectedResponse = {
        message: 'User Login successfully',
        access_token: 'mock.jwt.token',
        token_type: 'Bearer',
        expires_in: 900,
      }
      mockAuthService.login.mockResolvedValue(
        expectedResponse,
      )
      const result = await controller.login(loginDto);
      expect(mockAuthService.login).toHaveBeenCalledWith(
        loginDto,
      )
      expect(mockAuthService.login).toHaveBeenCalledTimes(1);
      expect(result).toEqual(expectedResponse);
    })
  })
})