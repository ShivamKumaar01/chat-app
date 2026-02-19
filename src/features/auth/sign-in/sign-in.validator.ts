import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class SigninValidator {
  @IsNotEmpty()
  @IsString()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @IsString()
  password: string;
}
