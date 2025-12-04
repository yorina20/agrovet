import { Injectable, Logger } from '@nestjs/common';
import { ProductService } from '../product/product.service';
import { ProductAlertResult } from '../alerts/types/alert.type';

@Injectable()
export class NotificacionService {
  private readonly logger = new Logger(NotificacionService.name);

  constructor(private readonly productService: ProductService) {}

  // ✅ IMPLEMENTADO
  async getNotifications() {
    const alerts = await this.productService.getAllAlerts();

    return {
      total: alerts.length,
      items: alerts,
    };
  }


async procesarAlertas(): Promise<void> {
  const allAlerts: ProductAlertResult[] = await this.productService.getAllAlerts();
  this.logger.log(`Procesando ${allAlerts.length} productos con alertas`);

  for (const p of allAlerts) {
    for (const a of p.alerts) {
      this.logger.warn(`[ALERTA] ${p.name} - ${a.message} - severidad:${a.severity}`);
    }
  }
}

}
