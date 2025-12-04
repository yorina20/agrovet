import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EntryDetailService } from './entrydetail.service';
import { EntryDetail } from './entities/entrydetail.entity';
import { Entry } from '../entry/entities/entry.entity';
import { Product } from '../product/entities/product.entity';
import { Batch } from '../batch/entities/batch.entity';
import { ProductModule } from 'src/product/product.module';
import { EntryDetailController } from './entrydetail.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      EntryDetail,
      Entry,
      Product,
      Batch,
    ]),
    ProductModule,
  ],
  controllers: [EntryDetailController],
  providers: [EntryDetailService],
  exports: [EntryDetailService],
})
export class EntryDetailModule {}
