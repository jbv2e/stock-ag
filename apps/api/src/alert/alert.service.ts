import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PriceAlert } from './entities/price-alert.entity';
import { CreateAlertDto } from './dto/create-alert.dto'; // Need to create DTO

@Injectable()
export class AlertService {
  constructor(
    @InjectRepository(PriceAlert)
    private alertRepository: Repository<PriceAlert>,
  ) {}

  async create(createAlertDto: CreateAlertDto) {
    const alert = this.alertRepository.create(createAlertDto);
    return await this.alertRepository.save(alert);
  }

  async findAll(userId: string) {
    return await this.alertRepository.find({ where: { userId } });
  }

  async findActive() {
    return await this.alertRepository.find({ 
        where: { isActive: true, isTriggered: false } 
    });
  }
}
