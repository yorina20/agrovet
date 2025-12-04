import { Controller, Get, Param } from '@nestjs/common';
import { BatchService } from './batch.service';

@Controller('batch')
export class BatchController {
  constructor(private readonly batchService: BatchService) {}

  @Get()
  findAll() {
    return this.batchService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.batchService.findOne(Number(id));
  }

  // Con productId
  @Get('available/product/:productId')
  getAvailableByProduct(@Param('productId') productId: number) {
    return this.batchService.getAvailableBatches(productId);
  }

  // Sin productId
  @Get('available')
  getAvailableAll() {
    return this.batchService.getAvailableBatches();
  }

  @Get('expiring')
  getExpiring() {
    return this.batchService.getExpiringBatches();
  }

  @Get('dashboard')
  getDashboard() {
    return this.batchService.getDashboardSummary();
  }
}
