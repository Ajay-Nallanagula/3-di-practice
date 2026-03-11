import { Injectable } from '@nestjs/common';
import { PowerService } from '../power-supply/power.service';

@Injectable()
export class DiskService {
    constructor(private powerService: PowerService) {
        
    }

    getData(): string {
        this.powerService.supplyPower(50);
        console.log('Disk is reading data from the storage.');
        return 'Disk is reading data from the storage.'
    }
}
