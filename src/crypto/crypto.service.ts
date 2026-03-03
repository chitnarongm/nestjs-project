import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as crypto from 'crypto';

@Injectable()
export class CryptoService {
  private readonly logger = new Logger(CryptoService.name);
  private readonly publicKey: string;
  private readonly privateKey: string;

  constructor(private configService: ConfigService) {
    this.publicKey = this.configService.get<string>('PUBLIC_KEY') || '';
    this.privateKey = this.configService.get<string>('PRIVATE_KEY') || '';

    if (!this.publicKey || !this.privateKey) {
      this.logger.error('RSA keys are not configured in environment variables');
    }
  }

  encrypt(payload: string) {
    try {
      const aesKey = crypto.randomBytes(32);
      const iv = crypto.randomBytes(16);

      const cipher = crypto.createCipheriv('aes-256-gcm', aesKey, iv);
      let encrypted = cipher.update(payload, 'utf8', 'base64');
      encrypted += cipher.final('base64');
      const authTag = cipher.getAuthTag();

      const aesBundle = Buffer.concat([
        iv,
        authTag,
        Buffer.from(encrypted, 'base64'),
      ]);

      const encryptedKey = crypto.privateEncrypt(
        {
          key: this.privateKey,
          padding: crypto.constants.RSA_PKCS1_PADDING,
        },
        aesKey,
      );

      return {
        successful: true,
        error_code: null,
        data: {
          data1: encryptedKey.toString('base64'),
          data2: aesBundle.toString('base64'),
        },
      };
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      this.logger.error(`Encryption failed: ${errorMessage}`);
      return {
        successful: false,
        error_code: 'ENCRYPTION_ERROR',
        data: null,
      };
    }
  }

  decrypt(data1: string, data2: string) {
    try {
      const encryptedKey = Buffer.from(data1, 'base64');
      const aesKey = crypto.publicDecrypt(
        {
          key: this.publicKey,
          padding: crypto.constants.RSA_PKCS1_PADDING,
        },
        encryptedKey,
      );

      const aesBundle = Buffer.from(data2, 'base64');
      const iv = aesBundle.subarray(0, 16);
      const authTag = aesBundle.subarray(16, 32);
      const encryptedData = aesBundle.subarray(32);

      const decipher = crypto.createDecipheriv('aes-256-gcm', aesKey, iv);
      decipher.setAuthTag(authTag);
      let decrypted = decipher.update(encryptedData, undefined, 'utf8');
      decrypted += decipher.final('utf8');

      return {
        successful: true,
        error_code: null,
        data: {
          payload: decrypted,
        },
      };
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      this.logger.error(`Decryption failed: ${errorMessage}`);
      return {
        successful: false,
        error_code: 'DECRYPTION_ERROR',
        data: null,
      };
    }
  }
}
