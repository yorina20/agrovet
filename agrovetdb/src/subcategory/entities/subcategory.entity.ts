import { Entity, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { Category } from '../../category/entities/category.entity';
import { Product } from 'src/product/entities/product.entity';

@Entity({ name: 'subcategory' })
export class Subcategory extends BaseEntity {
  @Column({ type: 'varchar' })
  name: string;

  
  @ManyToOne(() => Category, (category) => category.subcategories, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'category_id' })
  category: Category;

  @OneToMany(() => Product, (product) => product.subcategory)
  products: Product[];
}
