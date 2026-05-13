import { IsNotEmpty, IsBoolean } from 'class-validator';

export class ApproveReportDto {
  @IsBoolean()
  @IsNotEmpty()
  approved: boolean;
}
