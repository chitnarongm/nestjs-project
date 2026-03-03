import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class DecryptRequestDto {
  @ApiProperty({
    description: 'Encrypted data component 1',
    example: '...',
  })
  @IsString()
  @IsNotEmpty()
  data1: string;

  @ApiProperty({
    description: 'Encrypted data component 2',
    example: '...',
  })
  @IsString()
  @IsNotEmpty()
  data2: string;
}
