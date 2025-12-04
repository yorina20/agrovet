import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExitDetailService } from './exitdetail.service';
import { ExitDetailController } from './exitdetail.controller';
import { ExitDetail } from './entities/exitdetail.entity';
import { Exit } from '../exit/entities/exit.entity';
import { Product } from '../product/entities/product.entity';
import { Batch } from '../batch/entities/batch.entity';
import { Kardex } from 'src/kardex/entities/kardex.entity';
import { EntryDetail } from 'src/entrydetail/entities/entrydetail.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ExitDetail, Exit, Product,
     Batch,Kardex, EntryDetail, 
  ])],
  controllers: [ExitDetailController],
  providers: [ExitDetailService],
  exports: [ExitDetailService],
})
export class ExitDetailModule {}
