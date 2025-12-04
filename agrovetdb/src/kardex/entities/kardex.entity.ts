import { Entity, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../common/entities/base.entity';
import { EntryDetail } from '../../entrydetail/entities/entrydetail.entity';
import { ExitDetail } from '../../exitdetail/entities/exitdetail.entity';

@Entity({ name: 'kardex' })
export class Kardex extends BaseEntity {
  @ManyToOne(() => EntryDetail, (entryDetail) => entryDetail.kardexEntries, { nullable: true })
  @JoinColumn({ name: 'entry_detail_id' })
  entryDetail: EntryDetail  | null;

  @ManyToOne(() => ExitDetail, (exitDetail) => exitDetail.kardexExits, { nullable: true })
  @JoinColumn({ name: 'exit_detail_id' })
  exitDetail: ExitDetail  | null;
}
