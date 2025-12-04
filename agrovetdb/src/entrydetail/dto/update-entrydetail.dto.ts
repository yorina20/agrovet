import { PartialType } from '@nestjs/mapped-types';
import { CreateEntryDetailDto } from './create-entrydetail.dto';

export class UpdateEntryDetailDto extends PartialType(CreateEntryDetailDto) {}
