import { Controller, Get } from '@nestjs/common';
import { NotificacionService } from './notification.service';

@Controller('notifications')
export class NotificationController {
  constructor(private readonly notificationService: NotificacionService) {}

  @Get()
  async getNotifications() {
    return this.notificationService.getNotifications();
  }
}
