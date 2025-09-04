import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './users/users.module';
import { DocsModule } from './docs/docs.module';
import { TasksModule } from './tasks/tasks.module';
import { AuthModule } from './auth/auth.module';
import { FilesModule } from './files/files.module';

@Module({
  imports: [
      ConfigModule.forRoot({
    isGlobal:true,
    envFilePath: `.env.${process.env.NODE_ENV}`,
  }),
  PrismaModule,
  UsersModule,
  DocsModule,
  TasksModule,
  AuthModule,
  FilesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
