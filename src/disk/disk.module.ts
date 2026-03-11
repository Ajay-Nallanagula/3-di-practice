import { Module } from '@nestjs/common';
import { DiskService } from './disk.service';
import { PowerSupplyModule } from '../power-supply/power-supply.module';

@Module({
  providers: [DiskService],
  imports: [PowerSupplyModule],
  exports: [DiskService],
})
export class DiskModule {}
