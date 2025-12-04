import { Controller, Get, Param, Post, Body, ParseIntPipe } from '@nestjs/common';
import { ExitDetailService } from './exitdetail.service';
import { CreateExitDetailDto } from './dto/create-exitdetail.dto';
import { ExitDetail } from './entities/exitdetail.entity';

@Controller('exitdetail')
export class ExitDetailController {
  constructor(private readonly exitDetailService: ExitDetailService) {}

  // Listar todos los exitDetails
  @Get()
  async findAll(): Promise<ExitDetail[]> {
    return this.exitDetailService.findAll();
  }

  // Obtener uno por id
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<ExitDetail> {
    return this.exitDetailService.findOne(id);
  }

  /**
   * Crear varias salidas (venta, consumo interno o devolución)
   * type: 'VENTA' | 'CONSUMO' | 'DEVOLUCION'
   * Para DEVOLUCION, se debe enviar originalBatchId en el DTO
   */
  @Post(':exitId/:type')
  async createMany(
    @Param('exitId', ParseIntPipe) exitId: number,
    @Param('type') type: 'VENTA' | 'CONSUMO' | 'DEVOLUCION',
    @Body() items: CreateExitDetailDto[],
  ): Promise<ExitDetail[]> {
    return this.exitDetailService.createMany(exitId, items, type);
  }
}
