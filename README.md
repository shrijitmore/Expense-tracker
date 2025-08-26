# Expense Tracker API

A robust Node.js backend service for processing and managing expense receipts, featuring OCR capabilities, intelligent querying, and comprehensive expense management functionality. This enterprise-grade solution helps businesses and individuals track, analyze, and manage their expenses efficiently using advanced AI and cloud technologies.

## Table of Contents
- [Features](#features)
- [System Architecture](#system-architecture)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [API Documentation](#api-documentation)
- [Development Guide](#development-guide)
- [Deployment](#deployment)
- [Testing](#testing)
- [Troubleshooting](#troubleshooting)

## Features

### Core Features
- **User Authentication**
  - JWT-based secure authentication with token refresh
  - Seamless Supabase Auth integration with fallback options
  - Role-based access control (Admin, User, Viewer)
  - Password reset and email verification flows
  - Session management and device tracking

- **Receipt Processing**
  - Support for multiple image formats (JPEG, PNG, HEIF)
  - Maximum file size: 5MB per image
  - OCR text extraction powered by Gemini Vision API
  - Raw text input processing with structured parsing
  - Intelligent field extraction:
    - Date detection with multiple formats
    - Currency symbol recognition
    - Vendor name extraction
    - Line item parsing
    - Category suggestion
  - Batch upload support (up to 10 receipts)

- **Financial Management**
  - Multi-currency support with 170+ currencies
  - Real-time currency conversion via Exchange Rate API
  - Flexible categorization system:
    - Default categories
    - Custom category creation
    - Category hierarchies
  - Comprehensive reporting:
    - Monthly summaries
    - Category breakdown
    - Trend analysis
    - Export to CSV/PDF

- **Intelligent Querying**
  - Natural language processing for expense queries
  - Context-aware responses using transaction history
  - Advanced analytics:
    - Spending patterns
    - Category insights
    - Vendor analysis
  - Custom report generation

### Technical Features
- **Architecture**
  - Modular design with clear separation of concerns
  - Scalable microservices-ready structure
  - Event-driven components for async processing
  - Caching layer for improved performance

- **Security**
  - JWT-based authentication
  - Rate limiting per endpoint
  - Input validation and sanitization
  - File upload security checks
  - CORS configuration
  - Helmet security headers

- **Error Handling**
  - Structured error responses
  - Detailed logging
  - Error tracking and monitoring
  - Graceful fallbacks

- **Development Features**
  - Hot reloading
  - Environment-based configuration
  - Comprehensive testing suite
  - API documentation
  - Code quality tools

## System Architecture

### Tech Stack
- **Backend Core**
  - Node.js (v16+)
  - Express.js framework
  - ES Modules support

- **Database**
  - Primary: Supabase (PostgreSQL)
  - Local development: SQLite
  - Migration tools
  - Connection pooling

- **Authentication**
  - JWT implementation
  - Supabase Auth
  - Custom middleware
  - Session management

- **Storage**
  - Supabase Storage
  - Local file system fallback
  - Image optimization
  - Backup system

- **AI/ML Services**
  - Google Gemini Vision API for OCR
  - Text processing pipeline
  - Embedding generation
  - Vector similarity search

- **External Services**
  - Exchange Rate API
  - Email service integration
  - Analytics integration
  - Monitoring services

### Core Components
```plaintext
src/
├── controllers/    # Request handlers and route logic
│   ├── authController.js
│   ├── receiptController.js
│   ├── transactionController.js
│   └── queryController.js
├── services/      # Business logic and external service integration
│   ├── geminiService.js
│   ├── supabaseService.js
│   ├── fxService.js
│   └── emailService.js
├── routes/        # API route definitions
│   ├── authRoutes.js
│   ├── receiptRoutes.js
│   └── transactionRoutes.js
├── middleware/    # Custom middleware functions
│   ├── auth.js
│   ├── validation.js
│   └── rateLimiter.js
├── utils/         # Helper functions and shared utilities
│   ├── logger.js
│   ├── parser.js
│   └── validators.js
└── models/        # Data models and schema definitions
    ├── user.js
    ├── receipt.js
    └── transaction.js

## Prerequisites

### Required Software
- **Node.js**
  - Version: 16.x or higher
  - Download: [Node.js Official Website](https://nodejs.org/)
  - Verification: `node --version`

- **NPM**
  - Version: 8.x or higher
  - Included with Node.js
  - Verification: `npm --version`

### Optional Components
- **Supabase Account**
  - Free tier available
  - Setup: [Supabase Dashboard](https://supabase.com)
  - Required for production deployment

- **Google Cloud Account**
  - Required for Gemini Vision API
  - Setup: [Google Cloud Console](https://console.cloud.google.com)
  - Enable Gemini API and create credentials

## Installation

### Step 1: Project Setup
```bash
# Clone the repository
git clone https://github.com/yourusername/expense-tracker.git
cd expense-tracker

# Install dependencies
npm install