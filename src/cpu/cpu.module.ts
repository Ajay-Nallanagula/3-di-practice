import { Module } from '@nestjs/common';
import { CpuService } from './cpu.service';
import { PowerSupplyModule } from '../power-supply/power-supply.module';

@Module({
  providers: [CpuService],
  imports: [PowerSupplyModule],
  exports: [CpuService],
})
export class CpuModule {}
