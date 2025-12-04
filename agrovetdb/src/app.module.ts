import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SupplierModule } from './supplier/supplier.module';
import { EntryModule } from './entry/entry.module';
import { EntryDetailModule } from './entrydetail/entrydetail.module';
import { ProductModule } from './product/product.module';
import { SubcategoryModule } from './subcategory/subcategory.module';
import { UserModule } from './user/user.module';
import { RoleModule } from './role/role.module';
import { ExitModule } from './exit/exit.module';
import { ExitDetailModule } from './exitdetail/exitdetail.module';
import { UnitModule } from './unit/unit.module';

import { CategoryModule } from './category/category.module';
import { KardexModule } from './kardex/kardex.module';
import { BatchModule } from './batch/batch.module';
import { NotificationModule } from './notification/notification.module';
import { AuthModule } from './auth/auth.module';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ClusterModule } from './cluster/cluster.module';


@Module({
  imports: [
    TypeOrmModule.forRoot({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'admin',
  database: 'agrovet',
  autoLoadEntities: true,
  synchronize: true,
  }),
    SupplierModule,AuthModule,
    EntryModule,
    EntryDetailModule,
    BatchModule,
    ProductModule,
    CategoryModule,
    SubcategoryModule,
    UserModule,
    RoleModule,
    ExitModule,
    ExitDetailModule,
    UnitModule,
    ClusterModule,
    KardexModule,
    NotificationModule,
    UserModule,
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'SECRET123',
      signOptions: { expiresIn: '1d' },
    }),
    
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
