import { Entity, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { Exit } from '../../exit/entities/exit.entity';
import { Product } from '../../product/entities/product.entity';
import { Batch } from '../../batch/entities/batch.entity';
import { Kardex } from '../../kardex/entities/kardex.entity';

@Entity({ name: 'exitdetail' })
export class ExitDetail extends BaseEntity {
  @ManyToOne(() => Exit, (exit) => exit.details)
  @JoinColumn({ name: 'exit_id' })
  exit: Exit;

  @ManyToOne(() => Product, (product) => product.exitDetails)
  @JoinColumn({ name: 'product_id' })
  product: Product;

@ManyToOne(() => Batch, (batch) => batch.exitDetails)
@JoinColumn({ name: 'batch_id' })
batch: Batch; 


  @Column({ type: 'numeric', precision: 18, scale: 6 })
  quantity: number;

  @Column({ type: 'numeric', precision: 18, scale: 6 })
  unit_price: number;

  @Column({ type: 'numeric', precision: 18, scale: 6 })
  subtotal: number;

  @OneToMany(() => Kardex, (kardex) => kardex.exitDetail)
  kardexExits: Kardex[];
}
