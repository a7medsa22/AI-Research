import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, Length, MinLength } from "class-validator";
import {  ApiProperty} from "@nestjs/swagger";
export class RegisterDto  {
  @ApiProperty({ example: 'john@example.com' })
   @IsNotEmpty()
   @MinLength(6)
    @IsEmail()
    email:string
    
    @ApiProperty({ example: 'Ahmed Salah',required:false })
    @IsOptional()
    @Length(3,50)
    @IsString()
    name?:string

    @IsNotEmpty()
    @ApiProperty({ example: 'password123', minLength: 6 })
    @IsString()
    password:string
 
  
}
