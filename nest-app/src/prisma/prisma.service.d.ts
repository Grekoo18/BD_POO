import { OnModuleInit, OnModuleDestroy } from '@nestjs/common';
export declare class PrismaService implements OnModuleInit, OnModuleDestroy {
    private prismaClient;
    constructor();
    get user(): any;
    onModuleInit(): Promise<void>;
    onModuleDestroy(): Promise<void>;
}
