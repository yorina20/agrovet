import { Entity, Column, OneToMany } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { Product } from '../../product/entities/product.entity';

@Entity({ name: 'unit' })
export class Unit extends BaseEntity {
  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'varchar' })
  abbreviation: string;

  @Column({ type: 'numeric', precision: 18, scale: 6, default: 1 })
  content_quantity: number;

  @OneToMany(() => Product, (product) => product.unit)
  products: Product[];
}
