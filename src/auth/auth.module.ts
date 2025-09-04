import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Module({
  imports:[
    JwtModule.registerAsync({
      useFactory: async(config:ConfigService)=>({
        
          secret:config.get<string>('JWT_SECRET'),
          signOptions:{
            expiresIn:config.get<string>('JWT_EXPIRES_IN')
          },
        }),
        inject:[ConfigService]
    })
  ],
  controllers: [AuthController],
  providers: [AuthService],
  exports:[AuthService]
})
export class AuthModule {}
