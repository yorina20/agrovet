import { Entity, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { Product } from '../../product/entities/product.entity';
import { EntryDetail } from '../../entrydetail/entities/entrydetail.entity';
import { ExitDetail } from '../../exitdetail/entities/exitdetail.entity';

@Entity({ name: 'batch' })
export class Batch extends BaseEntity {
  @ManyToOne(() => Product, (product) => product.batches)
  @JoinColumn({ name: 'product_id' })
  product: Product;

  @ManyToOne(() => EntryDetail, (detail) => detail.batches)
  @JoinColumn({ name: 'entry_detail_id' })
  entryDetail: EntryDetail;

  // STOCK ACTUAL DEL LOTE
  @Column({ type: 'numeric', precision: 18, scale: 6, default: 0 })
  quantity: number;

  @Column({ type: 'date' })
  entry_date: Date;

  @Column({ type: 'date', nullable: true })
  expiration_date: Date | null;

  @OneToMany(() => ExitDetail, (detail) => detail.batch)
  exitDetails: ExitDetail[];
}
