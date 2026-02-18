import { Body, Controller, Post, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAdminDto } from './dto/create-admin.dto';
import { SuccessResponseDto } from '../types/commonTypes';
import { Response } from 'express';
import { JwtService } from '@nestjs/jwt';
import { LoginAdminDto } from './dto/login-admin.dto';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly jwtService: JwtService,
  ) {}

  @Post('create-admin')
  async createAdmin(
    @Body() createAdminDto: CreateAdminDto,
  ): Promise<SuccessResponseDto> {
    return this.authService.createAdmin(createAdminDto);
  }

  @Post('login')
  async login(
    @Body() loginAdminDto: LoginAdminDto,
    @Res({ passthrough: true }) res: Response,
  ): Promise<SuccessResponseDto> {
    const result = await this.authService.adminLogin(loginAdminDto);

    const admin = result.data;  

    const payload = {
      adminId: admin.id,
      email:admin.email,
    };

    const token = await this.jwtService.signAsync(payload);

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return result;
  }
}
