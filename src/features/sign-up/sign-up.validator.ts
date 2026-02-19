import { IsEmail, IsNotEmpty, IsString, Length } from 'class-validator';

export class SignupValidator {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @Length(1, 10)
  phone: string;

  @IsNotEmpty()
  @IsString()
  password: string;
}
