import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { AlertsService } from './alerts.service';
import { NotificationModule } from 'src/notification/notification.module';

@Module({
  imports: [ScheduleModule.forRoot(), NotificationModule],
  providers: [AlertsService],
  exports: [AlertsService],
})
export class AlertsModule {}
