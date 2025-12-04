import { Entity, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { User } from '../../user/entities/user.entity';
import { ExitDetail } from '../../exitdetail/entities/exitdetail.entity';

@Entity({ name: 'exit' })
export class Exit extends BaseEntity {
  @ManyToOne(() => User, (user) => user.exits)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ type: 'date' })
  date: Date;

  @Column({ type: 'varchar' })
  reason: string;

  @OneToMany(() => ExitDetail, (detail) => detail.exit)
  details: ExitDetail[];
}
