import { ConflictException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AdminHelper } from '../service/user-helper';
import { successFetchReponseDto, SuccessObjectResponseDto, SuccessResponseDto } from '../types/commonTypes';
import { CreateEmployeeDto } from './dto/creaet-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';

@Injectable()
export class EmployeeService {
      constructor(
    private readonly prisma: PrismaService,
    private readonly adminHelper: AdminHelper,
  ) {}

  async createEmployee(dto:CreateEmployeeDto,adminId:number):Promise<SuccessResponseDto> {

      const admin = await this.adminHelper.getUserOrThrow(adminId);

      const existEmployee = await this.prisma.employee.findFirst({
        where: {
          email: dto.email,
        },
      })

      if (existEmployee) {
        throw new Error('Employee already exists');
      }

      const phone = await this.prisma.employee.findFirst({
        where: {
          phone: dto.phone,
        },
      })

      if (phone) {
        throw new Error('Phone number already exists');
      }

      await this.prisma.employee.create({
        data: {
          adminId: admin.id,
          name: dto.name,
          email: dto.email,
          phone: dto.phone,
          designation: dto.designation,
          salary: dto.salary,
          status: dto.status,
        },
      });

    return {
      success: true,
      message: 'Employee created successfully',
      statusCode: HttpStatus.CREATED,
    }
      
  }


  async updateEmployee(
  employeeId: number,
  dto: UpdateEmployeeDto,
  adminId: number,
): Promise<SuccessResponseDto> {

 
  const admin = await this.adminHelper.getUserOrThrow(adminId);

 
  const employee = await this.prisma.employee.findFirst({
    where: {
      id: employeeId,
      adminId: admin.id,
    },
  });

  if (!employee) {
    throw new NotFoundException('Employee not found');
  }

  //  Check email uniqueness (if updating email)
  if (dto.email) {
    const emailExists = await this.prisma.employee.findFirst({
      where: {
        email: dto.email,
        NOT: { id: employeeId },
      },
    });

    if (emailExists) {
      throw new ConflictException('Email already exists');
    }
  }

  // Check phone uniqueness (if updating phone)
  if (dto.phone) {
    const phoneExists = await this.prisma.employee.findFirst({
      where: {
        phone: dto.phone,
        NOT: { id: employeeId },
      },
    });

    if (phoneExists) {
      throw new ConflictException('Phone number already exists');
    }
  }

  //Update employee
  await this.prisma.employee.update({
    where: { id: employeeId },
    data: dto,
  });

  return {
    success: true,
    message: 'Employee updated successfully',
    statusCode: HttpStatus.OK,
  };
}


async getEmployees(
  adminId: number,
  page = 1,
  limit = 10,
  search?: string,
): Promise<successFetchReponseDto> {

  
  const admin = await this.adminHelper.getUserOrThrow(adminId);

  page = Math.max(page, 1);
  limit = Math.max(limit, 1);

  const skip = (page - 1) * limit;

 
  const whereCondition: any = {
    adminId: admin.id,
  };

  /*
   
  */
  if (search?.trim()) {
    whereCondition.OR = [
      {
        name: {
          contains: search,
          mode: 'insensitive',
        },
      },
      {
        phone: {
          contains: search,
        },
      },
    ];
  }

 
  const totalCount = await this.prisma.employee.count({
    where: whereCondition,
  });

 
  const employees = await this.prisma.employee.findMany({
    where: whereCondition,
    skip,
    take: limit,
    orderBy: {
      createdAt: 'desc',
    },
  });

  const totalPages = Math.ceil(totalCount / limit);

  return {
    success: true,
    statusCode: HttpStatus.OK,
    data: employees,
    pagination: {
      totalItems: totalCount,
      totalPages,
      currentPage: page,
      limit,
    },
  };
}



async getEmployeeById(
  employeeId: number,
  adminId: number,
): Promise<SuccessObjectResponseDto> {

  
  await this.adminHelper.getUserOrThrow(adminId);


  const employee = await this.prisma.employee.findFirst({
    where: {
      id: employeeId
    },
  });

  if (!employee) {
    throw new NotFoundException('Employee not found');
  }

  return {
    success: true,
    statusCode: HttpStatus.OK,
    data: employee,
  };


  
}



async deleteEmployee(
  employeeId: number,
  adminId: number,
): Promise<SuccessResponseDto> {

  const admin = await this.adminHelper.getUserOrThrow(adminId);

 
  const employee = await this.prisma.employee.findFirst({
    where: {
      id: employeeId,
      adminId: admin.id, 
    },
  });

  if (!employee) {
    throw new NotFoundException('Employee not found');
  }

  await this.prisma.employee.delete({
    where: {
      id: employeeId,
    },
  });

  return {
    success: true,
    message: 'Employee deleted successfully',
    statusCode: HttpStatus.OK,
  };
}




}
