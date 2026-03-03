import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Length } from 'class-validator';

export class EncryptRequestDto {
  @ApiProperty({
    description: 'The payload to encrypt',
    example: 'Hello World',
    minLength: 0,
    maxLength: 2000,
  })
  @IsString()
  @IsNotEmpty()
  @Length(0, 2000)
  payload: string;
}
