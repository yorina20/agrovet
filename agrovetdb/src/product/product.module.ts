import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { ProductService } from './product.service';
import { ProductController } from './product.controller';
import { Batch } from '../batch/entities/batch.entity';
import { Subcategory } from '../subcategory/entities/subcategory.entity';
import { Unit } from '../unit/entities/unit.entity';
import { Cluster } from '../cluster/entities/cluster.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Product, Batch, Subcategory, Unit, Cluster])],
  providers: [ProductService],
  controllers: [ProductController],
  exports: [ProductService],
})
export class ProductModule {}
