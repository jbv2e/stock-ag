export class CreateAlertDto {
  userId: string;
  stockId: number;
  alertType: 'above' | 'below';
  targetPrice: number;
}
