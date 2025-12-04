import { Entity, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { Supplier } from '../../supplier/entities/supplier.entity';
import { User } from '../../user/entities/user.entity';
import { EntryDetail } from '../../entrydetail/entities/entrydetail.entity';

@Entity({ name: 'entry' })
export class Entry extends BaseEntity {
  @ManyToOne(() => Supplier, (supplier) => supplier.entries, {
    onDelete: 'RESTRICT',
    eager: false
  })
  @JoinColumn({ name: 'supplier_id' })
  supplier: Supplier;

  @ManyToOne(() => User, (user) => user.entries, {
    onDelete: 'RESTRICT',
    eager: false
  })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ type: 'date', name: 'entry_date' })
  entryDate: Date;

  @Column({ type: 'varchar', name: 'document_type', nullable: true })
  documentType: string; // factura, DUÍA, boleta

  @Column({ type: 'varchar', name: 'referral_guide', nullable: true })
  referralGuide: string; // guía de remisión

  @Column({ type: 'varchar', name: 'document_number', nullable: true })
  documentNumber: string; // número del documento

  @OneToMany(() => EntryDetail, (detail) => detail.entry, {
    cascade: false,
    eager: false
  })
  details: EntryDetail[];
}
