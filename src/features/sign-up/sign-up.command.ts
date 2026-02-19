import { SignupValidator } from './sign-up.validator';

export class SignupCommand {
  constructor(public readonly params: SignupValidator) {}
}
