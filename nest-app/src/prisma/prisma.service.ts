import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import * as path from 'path';

@Injectable()
export class PrismaService implements OnModuleInit, OnModuleDestroy {
  private prismaClient: any;

  async onModuleInit() {
    try {
      const { PrismaClient } = await import('../../../generated/prisma/client.js');
      this.prismaClient = new PrismaClient({} as any);
      await this.prismaClient.$connect();
    } catch (error) {
      console.error('Error initializing Prisma:', error);
      throw error;
    }
  }

  get user() {
    if (!this.prismaClient) {
      throw new Error('Prisma client not initialized');
    }
    return this.prismaClient.user;
  }

  async onModuleDestroy() {
    if (this.prismaClient) {
      await this.prismaClient.$disconnect();
    }
  }
}
