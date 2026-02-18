// shared.module.ts
import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { AdminHelper } from './user-helper';


@Module({
  imports: [PrismaModule],
  providers: [AdminHelper],
  exports: [AdminHelper], // now any module importing SharedModule can use it
})
export class SharedModule {}