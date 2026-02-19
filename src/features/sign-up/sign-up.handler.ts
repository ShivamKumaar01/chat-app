import { Injectable } from '@nestjs/common';
import { UserRepository } from 'src/infrastructure/database/repository/user/user.repository';
import { SignupCommand } from './sign-up.command';
import * as bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class SignupHandler {
  constructor(private readonly repository: UserRepository) {}

  public async handle(command: SignupCommand) {
    const { name, email, phone, password } = command.params;
    const user = await this.repository.findOne({ where: { email: email } });
    if (user) {
      throw new Error('user with this email already exists');
    }

    const hashedPassword = await bcrypt.hash(
      password,
      parseInt(process.env.SALT_ROUNDS ?? '10'),
    );
    const newUser = this.repository.create({
      uuid: uuidv4(),
      name,
      email,
      phone,
      password: hashedPassword,
    });
    return this.repository.registerUser(newUser);
  }
}
