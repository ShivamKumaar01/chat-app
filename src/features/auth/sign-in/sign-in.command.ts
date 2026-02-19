import { SigninValidator } from './sign-in.validator';

export class SigninQuery {
  constructor(public readonly params: SigninValidator) {}
}
