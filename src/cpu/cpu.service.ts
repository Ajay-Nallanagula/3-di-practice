import { Injectable } from '@nestjs/common';
import { PowerService } from '../power-supply/power.service';

@Injectable()
export class CpuService {
  
    constructor(private powerService: PowerService) {}

    compute(a:number,b:number): string {
        this.powerService.supplyPower(95);
        console.log('CPU is performing computations.'+ (a+b));
        return 'CPU is performing computations.'+ (a+b);
    }
}
