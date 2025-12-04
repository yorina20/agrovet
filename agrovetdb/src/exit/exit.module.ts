import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExitService } from './exit.service';
import { ExitController } from './exit.controller';
import { Exit } from './entities/exit.entity';
import { User } from '../user/entities/user.entity';
import { ExitDetailService } from '../exitdetail/exitdetail.service';
import { ExitDetail } from '../exitdetail/entities/exitdetail.entity';
import { Product } from '../product/entities/product.entity';
import { Batch } from '../batch/entities/batch.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Exit, User, ExitDetail, Product, Batch]),
  ],
  controllers: [ExitController],
  providers: [ExitService, ExitDetailService],
  exports: [ExitService],
})
export class ExitModule {}
