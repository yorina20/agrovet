import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { EntryService } from './entry.service';
import { EntryController } from './entry.controller';

import { Entry } from './entities/entry.entity';
import { EntryDetail } from 'src/entrydetail/entities/entrydetail.entity';
import { Supplier } from '../supplier/entities/supplier.entity';
import { User } from '../user/entities/user.entity';
import { Product } from '../product/entities/product.entity';
import { Kardex } from '../kardex/entities/kardex.entity';
import { ProductModule } from '../product/product.module';
import { EntryDetailService } from 'src/entrydetail/entrydetail.service';
import { Batch } from '../batch/entities/batch.entity';
import { BatchModule } from 'src/batch/batch.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Entry,
      EntryDetail,
      Supplier,
      User,
      Product,
      Kardex,
      Batch
    ]),
    ProductModule, BatchModule,
  ],
  providers: [
    EntryService,
    EntryDetailService 
  ],
  controllers: [EntryController],
  exports: [EntryService,EntryDetailService],
})
export class EntryModule {}
