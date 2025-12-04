// src/alerts/alerts.service.ts
import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { NotificacionService } from 'src/notification/notification.service';

@Injectable()
export class AlertsService {
  private readonly logger = new Logger(AlertsService.name);

  constructor(private readonly notificacionService: NotificacionService) {}

  // Cron diario a las 05:00 AM (ajusta si quieres otra hora)
  @Cron(CronExpression.EVERY_DAY_AT_5AM)
  async handleDailyAlerts() {
    this.logger.log('Cron: iniciando revisión diaria de alertas...');
    await this.notificacionService.procesarAlertas();
    this.logger.log('Cron: revisión diaria finalizada.');
  }
}
