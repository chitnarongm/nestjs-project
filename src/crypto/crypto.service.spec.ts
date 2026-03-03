import { ConfigService } from '@nestjs/config';
import { Test, TestingModule } from '@nestjs/testing';
import { CryptoService } from './crypto.service';

describe('CryptoService', () => {
  let service: CryptoService;

  const mockConfigService = {
    get: jest.fn((key: string) => {
      if (key === 'PUBLIC_KEY') {
        return `-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAmkVQ96NgKqF7ICuiORs6
iIKNgUg0y48qwdHcXs7szFUAyac9Fg4RoaYxbUKOyz4cb+pwGIawe5o6G3UNBhDi
YL6sHH0abdBYPR5YkwFq34a25oDjgoI4/zV/NBcrqeSqDTCIeGXfF2to774cMoF+
EaKY/Yt0lhizK2/jHQR7TfeLsJ6lsAEn5xEdQ6hT9I4wNoMjb7DHKn3sbtqd5KG5
12dDgicehN2z0krMhqLAHAXd3aEimkJPJ/I5x1WyVjF21eaAUfZs9d9C4msMuFTs
3NYvpCm7PUnT6y1Kk3CLSik/Z2KcDAebXWPRmiFdXWCp+HnMKcQ99kiLaaU/Bw9B
ZQIDAQAB
-----END PUBLIC KEY-----`;
      }
      if (key === 'PRIVATE_KEY') {
        return `-----BEGIN PRIVATE KEY-----
MIIEvAIBADANBgkqhkiG9w0BAQEFAASCBKYwggSiAgEAAoIBAQCaRVD3o2AqoXsg
K6I5GzqIgo2BSDTLjyrB0dxezuzMVQDJpz0WDhGhpjFtQo7LPhxv6nAYhrB7mjob
dQ0GEOJgvqwcfRpt0Fg9HliTAWrfhrbmgOOCgjj/NX80Fyup5KoNMIh4Zd8Xa2jv
vhwygX4Ropj9i3SWGLMrb+MdBHtN94uwnqWwASfnER1DqFP0jjA2gyNvsMcqfexu
2p3kobnXZ0OCJx6E3bPSSsyGosAcBd3doSKaQk8n8jnHVbJWMXbV5oBR9mz130Li
awy4VOzc1i+kKbs9SdPrLUqTcItKKT9nYpwMB5tdY9GaIV1dYKn4ecwpxD32SItp
pT8HD0FlAgMBAAECggEAHxMRUSB+kXe/hmZjod8jNjYd7MmvoMUw1qPAIPTLbAk/
RF9EhbnFwWrpj9mVS8kyDzUI6VfQGsWhKMC2I9+oydX+cyqb9Ty/WWhQbSQe8/F9
zAZwTWyPsJCFE+gK6ojd3BRHmQDkJCKFm60OnvnIfCLlcETz8fv9syUxeTna4IRJ
Ymrzg9ckWE3m08B7/9qgN3oX891FJLwwPHHfiT0JRC3dkP8ZMtEpHlsLmp7gniiS
KlPw9iGzHaN9xNDr47kFLnjOz7V6tJqQynfURbtsM/3Yffjxw4XyVlnfh1y7+3nP
W2NdrIiBPDkJM/iOoz9v1bH6VRDr8HIMtFoD0LPKbQKBgQDPugU2PxPYEZxkxYTK
v8sP1BmiQUTbrg2hLaTdYjApRk5l0bQ78YxtlmxaJfZ+SGY0BBLqd11CYTLKkQPm
fUdnEBnuAQeQSagJ8QcFDddls4WjZV+hL6uDe0nDFGVHhQcXH3vnfFPRUzE5TiHv
Adx3cC0+hhyfgGxeityyiACdEwKBgQC+Hx+EIw2xlSVOU19T6LZTe0lh4fjdO4aO
nKSyWdMeUlI25bT9fmzBNf1l4D8hjpA9fJYCavG/RwleuP3y7he2na0hgAgfUrHf
RYDVMiWGtRNCHIO2U/rbl3b4+fe/zNsMZAGZ+elRIhCDmt8hfVDnF9iCGZNQoZwU
i1fRMJ9OpwKBgElhLhwmliz6s6OJfspcjDAQPenqYpez2Y65YAbwe5DpDCK9vIx8
XJ4NyELkLDoZ+ziew8vd1KzxRw71wUn3sXR/5JkF9hULX/f7E/6+D/wWObwpwGlh
PJZaxAjMuKZWINYTQiLY8Yb9e2MB7czPfIEYuHLgz1Ws+RtAtIvArW7PAoGAeqgH
pC8dQYlQZSTipnbHUjqC0FSCQvCJUe57TtkmnDRN+D7gMn7i2Q/k6FnxQMwCALkk
6nBmgJnq0KKWq6ixwc4eCTPZiaPHP51OjbzpeuvNfeR5kSLC//LK/bv++03FsEvA
wL77qK1KbC15cNixXjYDJ4Qqh2WMFbEEOeCdlpcCgYBnSTqI9jMQlWK7BSiF9RJI
7s5DD/5ybC34JjsUMQwva5N0PvyrlVMpsUcEtqEaXiNAonxP214ZF8sXByJBd3Gs
cwajMSFi6sKielhDEfvCs1b1V2yn9R+Ki6xE3W034tbF7co1GrTlo6r5A4aIms4O
2aMS7VpQ30rXnIQpXPrjIg==
-----END PRIVATE KEY-----`;
      }
      return null;
    }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CryptoService,
        {
          provide: ConfigService,
          useValue: mockConfigService,
        },
      ],
    }).compile();

    service = module.get<CryptoService>(CryptoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('Encryption and Decryption', () => {
    it('should encrypt and decrypt a payload correctly using Private Encrypt / Public Decrypt', () => {
      const payload = 'Test Payload 123!@#';
      const encryptResult = service.encrypt(payload);

      expect(encryptResult.successful).toBe(true);
      expect(encryptResult.data).toBeDefined();
      expect(encryptResult.data?.data1).toBeDefined();
      expect(encryptResult.data?.data2).toBeDefined();

      const decryptResult = service.decrypt(
        encryptResult.data!.data1,
        encryptResult.data!.data2,
      );

      expect(decryptResult.successful).toBe(true);
      expect(decryptResult.data?.payload).toBe(payload);
    });

    it('should handle large payloads (up to 2000 chars)', () => {
      const payload = 'A'.repeat(2000);
      const encryptResult = service.encrypt(payload);

      expect(encryptResult.successful).toBe(true);

      const decryptResult = service.decrypt(
        encryptResult.data!.data1,
        encryptResult.data!.data2,
      );

      expect(decryptResult.successful).toBe(true);
      expect(decryptResult.data?.payload).toBe(payload);
    });

    it('should return error for invalid data1 (RSA key)', () => {
      const decryptResult = service.decrypt('invalid-base64', 'some-data');
      expect(decryptResult.successful).toBe(false);
      expect(decryptResult.error_code).toBe('DECRYPTION_ERROR');
    });
  });
});
