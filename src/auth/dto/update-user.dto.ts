import { PartialType } from '@nestjs/mapped-types';
import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';

export class LoginDto  {
      @ApiProperty({ example: 'john@example.com' })
       @IsNotEmpty()
       @MinLength(6)
        @IsEmail()
        email:string
        
      
    
        @IsNotEmpty()
        @ApiProperty({ example: 'password123', minLength: 6 })
        @IsString()
        password:string
}
