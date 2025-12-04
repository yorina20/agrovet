import { Module } from '@nestjs/common';
import { ProductModule } from '../product/product.module';
import { NotificacionService } from './notification.service';

@Module({
  imports: [ProductModule],
  providers: [NotificacionService],
  exports: [NotificacionService],
})
export class NotificationModule {}

