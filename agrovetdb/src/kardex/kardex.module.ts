import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Kardex } from './entities/kardex.entity';
import { KardexService } from './kardex.service';
import { KardexController } from './kardex.controller';
import { EntryDetail } from '../entrydetail/entities/entrydetail.entity';
import { ExitDetail } from '../exitdetail/entities/exitdetail.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Kardex, EntryDetail, ExitDetail,
    
  ])],
  controllers: [KardexController],
  providers: [KardexService],
})
export class KardexModule {}
