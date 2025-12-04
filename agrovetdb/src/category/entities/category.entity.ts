import { Entity, Column, OneToMany } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { Subcategory } from '../../subcategory/entities/subcategory.entity';

@Entity({ name: 'category' })
export class Category extends BaseEntity {
  @Column({ type: 'varchar' })
  name: string;

   @OneToMany(() => Subcategory, (sub) => sub.category)
  subcategories: Subcategory[];
}
