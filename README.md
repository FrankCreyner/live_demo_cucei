# TechStore

TechStore is a realistic demo e-commerce web application built with React, TypeScript, and a mock service layer. The repository is intentionally structured to support code analysis, search, debugging, documentation generation, and navigation across related files.

## Project structure

- `src/`: application entry point, app shell, and styles
- `components/`: React UI components for storefront flows
- `services/`: API-like service layer for auth, products, and payments
- `models/`: shared domain models and demo entities
- `utils/`: reusable helpers and formatters
- `database/`: SQL schema and seed data
- `tests/`: unit, integration, and end-to-end examples
- `docs/`: technical and contributor documentation
- `public/`: static assets served directly
- `assets/`: placeholder images and design resources
- `config/`: optional environment and tooling configuration

## Features

- Home page with featured categories and metrics
- Product catalog with inventory snapshot
- Shopping cart summary and totals
- User profile overview
- Checkout progress and payment summary
- Mock authentication, product listing, and payment processing
- SQL schema plus realistic seed data for products, users, and orders
- Unit, integration, and end-to-end test examples
- CI workflow for install, test, and build validation

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment variables:
   ```bash
   cp .env.example .env
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Available scripts

- `npm run dev`: start local development server
- `npm run build`: type-check and build the app
- `npm run test`: run unit and integration tests
- `npm run test:e2e`: run Playwright end-to-end tests
- `npm run seed:db`: print seed dataset summary

## Usage notes

**Important:** This repository intentionally contains mock data and demo credentials only; it must not be connected to production services or real customer information.

This project is designed as a demonstration workspace rather than a production deployment. Many files include realistic sample content to support:

- searching for domain concepts across folders
- tracing data flow between models, services, and UI
- modifying documentation and configuration
- debugging TypeScript and React integration issues
- reviewing SQL schemas and historical order data

## Demo credentials

- Customer: `mariana.torres@techstore.demo`
- Password: any string with at least 8 characters

## License

Released under the MIT License. See `LICENSE` for details.