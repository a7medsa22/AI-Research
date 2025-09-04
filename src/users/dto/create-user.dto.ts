import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, Length, MinLength } from "class-validator";
export class CreateUserDto {
     @IsNotEmpty()
     @MinLength(6)
      @IsEmail()
      email:string
      
      @IsOptional()
      @Length(3,50)
      @IsString()
      name?:string
  
      @IsNotEmpty()
      @IsString()
      password:string
  
}
