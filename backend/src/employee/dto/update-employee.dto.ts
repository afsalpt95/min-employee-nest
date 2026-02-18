import { PartialType } from '@nestjs/swagger';
import { CreateEmployeeDto } from './creaet-employee.dto';



export class UpdateEmployeeDto extends PartialType(CreateEmployeeDto) {}