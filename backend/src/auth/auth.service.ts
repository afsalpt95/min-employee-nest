import { HttpStatus, Injectable } from '@nestjs/common';
import {
  SuccessObjectResponseDto,
  SuccessResponseDto,
} from '../types/commonTypes';
import bcrypt from 'bcrypt';
import { CreateAdminDto } from './dto/create-admin.dto';
import { AdminService } from '../admin/admin.service';
import { LoginAdminDto } from './dto/login-admin.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly admniService: AdminService,
  ) {}
  async createAdmin(
    createAdminDto: CreateAdminDto,
  ): Promise<SuccessResponseDto> {
    const salt = await bcrypt.genSalt();
    const hash = await bcrypt.hash(createAdminDto.password, salt);

    await this.admniService.createAdmin({
      ...createAdminDto,
      password: hash,
    });

    return {
      success: true,
      message: 'Admin created successfully',
      statusCode: HttpStatus.CREATED,
    };
  }

  async adminLogin(loginAdminDto: LoginAdminDto): Promise<SuccessResponseDto> {
    const admin = await this.admniService.admin_login(loginAdminDto);

    return {
      success: true,
      message: 'Admin login successfully',
      statusCode: HttpStatus.CREATED,
       data: admin,
    };
  }
}
