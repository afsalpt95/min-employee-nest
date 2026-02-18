import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { EmployeeService } from './employee.service';
import { AuthGuard } from 'src/auth/auth.guard';
import { AuthRequest } from 'src/admin/admin.types';
import { CreateEmployeeDto } from './dto/creaet-employee.dto';
import { successFetchReponseDto, SuccessObjectResponseDto, SuccessResponseDto } from 'src/types/commonTypes';
import { UpdateEmployeeDto } from './dto/update-employee.dto';

@Controller('employee')
export class EmployeeController {
  constructor(private readonly employeeService: EmployeeService) {}

  @UseGuards(AuthGuard)
  @Post()
  async create(
    @Req() req: AuthRequest,
    @Body() createEmployeeDto: CreateEmployeeDto,
  ): Promise<SuccessResponseDto> {
    const adminId = Number(req.admin.adminId);
    return this.employeeService.createEmployee(createEmployeeDto, adminId);
  }

  @UseGuards(AuthGuard)
  @Get()
  async GetAll(
    @Req() req: AuthRequest,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
    @Query('search') search?: string,
  ): Promise<successFetchReponseDto> {
    const adminId = Number(req.admin.adminId);
    return this.employeeService.getEmployees(
      adminId,
      Number(page),
      Number(limit),
      search,
    );
  }


  @UseGuards(AuthGuard)
  @Put()
  async update(
    @Req() req: AuthRequest,
    @Query('employeeId' , ParseIntPipe) employeeId: number,
    @Body() updateemployeeDto: UpdateEmployeeDto,
  ): Promise<SuccessResponseDto> {
    const adminId = Number(req.admin.adminId);
    return this.employeeService.updateEmployee(
      employeeId,
      updateemployeeDto,
      adminId,
    );
  }


   @UseGuards(AuthGuard)
  @Get()
  async GetOne(
    @Req() req: AuthRequest,
    @Query('employeeId' , ParseIntPipe) employeeId: number,
  ): Promise<SuccessObjectResponseDto> {
    const adminId = Number(req.admin.adminId);
    return this.employeeService.getEmployeeById(
      employeeId,
      adminId,
    );
  }


    @UseGuards(AuthGuard)
  @Delete(':employeeId')
  async delete(
    @Req() req: AuthRequest,
    @Param('employeeId', ParseIntPipe) employeeId: number,
  ): Promise<SuccessResponseDto> {
    const adminId = Number(req.admin.adminId);
    return this.employeeService.deleteEmployee(employeeId, adminId);
  }

}
