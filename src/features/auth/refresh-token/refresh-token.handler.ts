import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

@Injectable()
export class RefreshTokenHandler {
  constructor(private readonly jwtService: JwtService) {}

  async handle(request: Request) {
    const refreshToken = request.cookies?.refreshToken;

    if (!refreshToken) {
      throw new UnauthorizedException('Refresh token not found');
    }

    try {
      const payload = await this.jwtService.verifyAsync(refreshToken);

      const newAccessToken = await this.jwtService.signAsync(
        { sub: payload.sub, email: payload.email },
        { expiresIn: '15m' },
      );

      return {
        accessToken: newAccessToken,
        message: 'Access token refreshed',
      };
    } catch {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }
  }
}
