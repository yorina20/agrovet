import { Entity, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { EntryDetail } from '../../entrydetail/entities/entrydetail.entity';
import { ExitDetail } from '../../exitdetail/entities/exitdetail.entity';
import { Batch } from '../../batch/entities/batch.entity';
import { Subcategory } from '../../subcategory/entities/subcategory.entity';
import { Unit } from '../../unit/entities/unit.entity';
import { Cluster } from '../../cluster/entities/cluster.entity';

@Entity({ name: 'product' })
export class Product extends BaseEntity {
  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'varchar', nullable: true })
  description: string;


  @Column({ type: 'numeric', precision: 18, scale: 6, default: 0 })
  min_stock: number;

  @Column({ type: 'numeric', precision: 18, scale: 6, default: 0 })
  max_stock: number;

  @Column({ type: 'varchar', nullable: true })
  image_url: string;

  @ManyToOne(() => Subcategory, (sub) => sub.products)
  @JoinColumn({ name: 'subcategory_id' })
  subcategory: Subcategory;

  @ManyToOne(() => Unit, (unit) => unit.products)
  @JoinColumn({ name: 'unit_id' })
  unit: Unit;

  @ManyToOne(() => Cluster, (cluster) => cluster.products)
  @JoinColumn({ name: 'cluster_id' })
  cluster: Cluster;

  @OneToMany(() => EntryDetail, (detail) => detail.product)
  entryDetails: EntryDetail[];

  @OneToMany(() => ExitDetail, (detail) => detail.product)
  exitDetails: ExitDetail[];

  @OneToMany(() => Batch, (batch) => batch.product)
  batches: Batch[];
}
