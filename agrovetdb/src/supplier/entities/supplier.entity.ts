import { Entity, Column, OneToMany } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { Entry } from '../../entry/entities/entry.entity';

@Entity({ name: 'supplier' })
export class Supplier extends BaseEntity {
  @Column({ type: 'varchar' })
  name: string;

 @Column({ type: 'varchar', nullable: true })
 ruc: string;

  @Column({ type: 'varchar', nullable: true })
  address: string;

  @Column({ type: 'varchar', nullable: true })
  phone: string;

  @Column({ type: 'varchar', nullable: true })
  email: string;

  @OneToMany(() => Entry, (entry) => entry.supplier)
  entries: Entry[];
}
