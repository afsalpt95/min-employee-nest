import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateAdminDto } from '../auth/dto/create-admin.dto';
import { SuccessObjectResponseDto, SuccessResponseDto } from '../types/commonTypes';
import { PrismaService } from '../prisma/prisma.service';
import { Role } from './admin.types';
import { LoginAdminDto } from '../auth/dto/login-admin.dto';
import bcrypt from 'bcrypt'



@Injectable()
export class AdminService {

  constructor(private readonly prisma: PrismaService) {}

  async createAdmin(data: CreateAdminDto) {

    const existingAdmin = await this.prisma.admin.findUnique({
      where: { email: data.email }
    });

    if (existingAdmin) {
      throw new ConflictException('Admin already exists');
    }

    return this.prisma.admin.create({
      data: {
        name: data.name,
        email: data.email,
        password: data.password, // already hashed in AuthService
        role: data.role ?? Role.superAdmin
      }
    });
  }


async admin_login(loginAdminDto: LoginAdminDto) {
  const { email, password } = loginAdminDto;

  const existingAdmin = await this.prisma.admin.findUnique({
    where: { email },
  });

  if (!existingAdmin) {
    throw new NotFoundException('Admin not found');
  }

  const isPasswordValid = await bcrypt.compare(
    password,
    existingAdmin.password,
  );

  if (!isPasswordValid) {
    throw new ConflictException('Invalid admin credentials');
  }

  const { password: _, ...adminwithoutPassword } = existingAdmin;

  return adminwithoutPassword; 
}

}
