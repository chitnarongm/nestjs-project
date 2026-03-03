import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CryptoService } from './crypto.service';
import { DecryptRequestDto } from './dto/decrypt-request.dto';
import { EncryptRequestDto } from './dto/encrypt-request.dto';

@ApiTags('Crypto')
@Controller()
export class CryptoController {
  constructor(private readonly cryptoService: CryptoService) {}

  @Post('get-encrypt-data')
  @ApiOperation({ summary: 'Encrypt payload using RSA hybrid encryption' })
  @ApiResponse({ status: 200, description: 'Encryption successful' })
  getEncryptData(@Body() encryptDto: EncryptRequestDto) {
    return this.cryptoService.encrypt(encryptDto.payload);
  }

  @Post('get-decrypt-data')
  @ApiOperation({ summary: 'Decrypt data using RSA hybrid decryption' })
  @ApiResponse({ status: 200, description: 'Decryption successful' })
  getDecryptData(@Body() decryptDto: DecryptRequestDto) {
    return this.cryptoService.decrypt(decryptDto.data1, decryptDto.data2);
  }
}
