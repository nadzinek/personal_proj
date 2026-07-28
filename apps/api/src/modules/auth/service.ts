import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { authRepository } from './repository';
import { config } from '../../config';
import { RegisterInput, LoginInput } from './schema';
import { AppError } from '../../middleware/errorHandler';

class AuthService {
  async register(data: RegisterInput) {
    const existingUser = await authRepository.findByEmail(data.email);
    if (existingUser) {
      throw new AppError(400, 'EMAIL_EXISTS', 'Email already registered');
    }

    const hashedPassword = await bcrypt.hash(data.password, 12);
    
    const user = await authRepository.create({
      email: data.email,
      passwordHash: hashedPassword,
      fullName: data.fullName,
      role: 'student',
    });

    const tokens = this.generateTokens(user.id, user.role);
    
    return {
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
      },
      ...tokens,
    };
  }

  async login(data: LoginInput) {
    const user = await authRepository.findByEmail(data.email);
    if (!user) {
      throw new AppError(401, 'INVALID_CREDENTIALS', 'Invalid email or password');
    }

    const isValidPassword = await bcrypt.compare(data.password, user.passwordHash);
    if (!isValidPassword) {
      throw new AppError(401, 'INVALID_CREDENTIALS', 'Invalid email or password');
    }

    const tokens = this.generateTokens(user.id, user.role);
    
    return {
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
      },
      ...tokens,
    };
  }

  async refreshToken(refreshToken: string) {
    try {
      const decoded = jwt.verify(refreshToken, config.jwtSecret) as any;
      const tokens = this.generateTokens(decoded.userId, decoded.role);
      return tokens;
    } catch (error) {
      throw new AppError(401, 'INVALID_TOKEN', 'Invalid refresh token');
    }
  }

  async logout(refreshToken: string) {
    // In a real implementation, you would blacklist the token in Redis
    // For now, we'll just return success
    return { message: 'Logged out successfully' };
  }

  private generateTokens(userId: string, role: string) {
    const accessToken = jwt.sign(
      { userId, role },
      config.jwtSecret,
      { expiresIn: config.jwtExpiresIn }
    );

    const refreshToken = jwt.sign(
      { userId, role },
      config.jwtSecret,
      { expiresIn: config.jwtRefreshExpiresIn }
    );

    return { accessToken, refreshToken };
  }
}

export const authService = new AuthService();
