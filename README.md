## Prerequisites

- Node.js (Latest LTS recommended)
- npm

## Setup

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Configure Environment Variables**:
   Copy `.env.example` to `.env` and provide your RSA keys.
   ```bash
   cp .env.example .env
   ```
   _Note: The project already includes sample keys in `.env` for quick start._

## How to Start Service

### Development

```bash
npm run start:dev
```

### Production

```bash
npm run build
npm run start:prod
```

The service will be available at `http://localhost:3000`.

## API Documentation

Swagger UI at:
[http://localhost:3000/api-docs](http://localhost:3000/api-docs)

### Endpoints

- **POST /get-encrypt-data**: To encrypt a string payload.
- **POST /get-decrypt-data**: To decrypt data using the provided components.

## Running Tests

```bash
npm run test
```
