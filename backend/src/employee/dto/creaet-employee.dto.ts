import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateEmployeeDto {

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  phone: string;

  @IsString()
  @IsNotEmpty()
  designation: string;

  @IsString()
  @IsNotEmpty()
  salary: number;

  @IsString()
  @IsNotEmpty()
  status: string;
}