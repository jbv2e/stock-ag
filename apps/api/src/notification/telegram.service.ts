import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import TelegramBot = require('node-telegram-bot-api');

@Injectable()
export class TelegramService implements OnModuleInit {
  private readonly logger = new Logger(TelegramService.name);
  private bot: TelegramBot;

  constructor(private configService: ConfigService) {}

  onModuleInit() {
    const token = this.configService.get<string>('TELEGRAM_BOT_TOKEN');
    if (!token) {
      this.logger.warn('TELEGRAM_BOT_TOKEN not found. Telegram bot will not start.');
      return;
    }

    this.bot = new TelegramBot(token, { polling: true });
    this.setupCommands();
    this.logger.log('Telegram Bot initialized');
  }

  private setupCommands() {
    this.bot.onText(/\/start/, (msg) => {
      const chatId = msg.chat.id;
      this.bot.sendMessage(chatId, '안녕하세요! 주식 알림 봇입니다. /help 를 입력하여 사용법을 확인하세요.');
    });

    this.bot.onText(/\/help/, (msg) => {
      const chatId = msg.chat.id;
        const helpMessage = 
        `사용 가능한 명령어:\n` +
        `/start - 봇 시작\n` +
        `/id - 내 Chat ID 확인 (웹 연동용)`;
      this.bot.sendMessage(chatId, helpMessage);
    });

    this.bot.onText(/\/id/, (msg) => {
        const chatId = msg.chat.id;
        this.bot.sendMessage(chatId, `당신의 Chat ID: ${chatId}\n웹 서비스 알림 설정에 이 ID를 입력하세요.`);
    });
  }

  async sendAlertMessage(chatId: string, message: string) {
    if (!this.bot) return;
    try {
      await this.bot.sendMessage(chatId, message);
    } catch (error) {
      this.logger.error(`Failed to send Telegram message to ${chatId}`, error);
    }
  }
}
