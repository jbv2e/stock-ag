import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { BrokerAdapter, StockPrice } from '../interfaces/broker-adapter.interface';
import axios from 'axios';

@Injectable()
export class KoreaInvestmentAdapter implements BrokerAdapter {
  private readonly logger = new Logger(KoreaInvestmentAdapter.name);
  private readonly baseUrl = 'https://openapi.koreainvestment.com:9443'; // Real Prod URL
  // Note: For dev/testing, might use 'https://openapivts.koreainvestment.com:29443' (Virtual)

  private accessToken: string | null = null;
  private tokenExpiresAt: Date | null = null;

  constructor(private configService: ConfigService) {}

  getName(): string {
    return 'KoreaInvestment';
  }

  async getCurrentPrice(symbol: string): Promise<StockPrice> {
    await this.ensureAuthenticated();

    try {
      const response = await axios.get(
        `${this.baseUrl}/uapi/domestic-stock/v1/quotations/inquire-price`,
        {
          headers: {
            Authorization: `Bearer ${this.accessToken}`,
            appkey: this.configService.get<string>('KOREIS_APPKEY'),
            appsecret: this.configService.get<string>('KOREIS_APPSECRET'),
            tr_id: 'FHKST01010100', // Current price inquiry TR ID
          },
          params: {
            FID_COND_MRKT_DIV_CODE: 'J',
            FID_INPUT_ISCD: symbol,
          },
        },
      );

      const data = response.data.output;
      return {
        symbol,
        price: parseInt(data.stck_prpr),
        change: parseInt(data.prdy_vrss),
        changeRate: parseFloat(data.prdy_ctrt),
        volume: parseInt(data.acml_vol),
        timestamp: new Date(),
      };
    } catch (error) {
      this.logger.error(`Failed to fetch price for ${symbol}`, error);
      throw error;
    }
  }

  private async ensureAuthenticated() {
    if (this.accessToken && this.tokenExpiresAt && this.tokenExpiresAt > new Date()) {
      return;
    }
    
    // Simple basic auth logic for now. 
    // In production, this should be robust with refresh tokens and locks (Redis).
    await this.refreshAccessToken();
  }

  private async refreshAccessToken() {
    try {
        const response = await axios.post(`${this.baseUrl}/oauth2/tokenP`, {
            grant_type: 'client_credentials',
            appkey: this.configService.get<string>('KOREIS_APPKEY'),
            appsecret: this.configService.get<string>('KOREIS_APPSECRET'),
        });

        this.accessToken = response.data.access_token;
        // Allows for a buffer before actual expiration
        const expiresIn = response.data.expires_in - 60; 
        this.tokenExpiresAt = new Date(Date.now() + expiresIn * 1000);
        
        this.logger.log('Korea Investment API Access Token Refreshed');
    } catch (error) {
        this.logger.error('Failed to refresh access token', error);
        throw error;
    }
  }
}
