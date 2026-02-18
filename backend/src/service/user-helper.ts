import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';


@Injectable()
export class AdminHelper {
  constructor(private readonly prisma: PrismaService) {}

  async getUserOrThrow(adminId: number) {
    const admin = await this.prisma.admin.findUnique({
      where: { id: adminId },
    });


    if (!admin) {
      throw new NotFoundException('Admin not found');
    }

    return admin;
  }

}
