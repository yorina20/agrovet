import { PartialType } from '@nestjs/mapped-types';
import { CreateExitDetailDto } from './create-exitdetail.dto';

export class UpdateExitDetailDto extends PartialType(CreateExitDetailDto) {}
