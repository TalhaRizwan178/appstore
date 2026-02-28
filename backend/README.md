# Store App Backend API

A comprehensive Node.js backend API for an e-commerce store application built with Express.js, MySQL, and Sequelize.

## Features

- 🔐 JWT Authentication & Authorization
- 👥 User Management (Admin & Regular Users)
- 🛍️ Product Management with Categories
- 📦 Order Management System
- 🖼️ Image Upload Support
- 📊 Data Validation & Error Handling
- 🔒 Security Middleware (Helmet, CORS, Rate Limiting)
- 📝 Comprehensive API Documentation

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL
- **ORM**: Sequelize
- **Authentication**: JWT (jsonwebtoken)
- **File Upload**: Multer
- **Security**: Helmet, CORS, bcryptjs
- **Validation**: express-validator

## Prerequisites

- Node.js (v14 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the backend directory:
   ```env
   MYSQL_DB=store_app
   MYSQL_USER=root
   MYSQL_PASSWORD=root
   MYSQL_HOST=localhost
   MYSQL_PORT=3306
   JWT_SECRET=f1e43298093c25aef97814fcd24d88b8d3ccce0ee7635cce8676aedf3b5951a7
   PORT=5000
   NODE_ENV=development
   ```

4. **Database Setup**
   - Create a MySQL database named `store_app`
   - The application will automatically create tables and relationships

5. **Seed Database (Optional)**
   ```bash
   npm run seed
   ```

6. **Start the server**
   ```bash
   # Development
   npm run dev
   
   # Production
   npm start
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user (email, password, role)
- `POST /api/auth/login` - User login (email, password)
- `GET /api/auth/me` - Get current user info
- `PUT /api/auth/profile` - Update user profile
- `PUT /api/auth/change-password` - Change password

### Products
- `GET /api/products` - Get all products (with pagination, search, filters)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)
- `DELETE /api/products/:id` - Delete product (Admin only)

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get category by ID
- `POST /api/categories` - Create category (Admin only)
- `PUT /api/categories/:id` - Update category (Admin only)
- `DELETE /api/categories/:id` - Delete category (Admin only)

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user orders (or all orders for admin)
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id/status` - Update order status (Admin only)
- `PUT /api/orders/:id/cancel` - Cancel order

### Health Check
- `GET /api/health` - API health status

## Database Schema

### Users
- id, firstName, lastName, email, password, role, phone, isActive, lastLogin

### Categories
- id, name, icon, description, isActive, sortOrder

### Products
- id, name, description, price, image, stock, sku, categoryId, isActive, weight, dimensions, tags

### Orders
- id, orderNumber, userId, status, total, subtotal, tax, shipping, customerInfo, shippingAddress, billingAddress, paymentInfo, notes, trackingNumber, shippedAt, deliveredAt

### Order Items
- id, orderId, productId, quantity, price, total

## Authentication

The API uses JWT tokens for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## File Uploads

Product images are uploaded to `/uploads/products/` directory. The API accepts image files up to 5MB in size.

## Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [] // Optional validation errors
}
```

## Rate Limiting

- 100 requests per 15 minutes per IP address
- Applied to all `/api/` routes

## CORS Configuration

Configured to allow requests from:
- Development: `http://localhost:3000`, `http://localhost:5173`
- Production: Update in `server.js`

## Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run seed` - Seed database with sample data

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| MYSQL_DB | Database name | store_app |
| MYSQL_USER | Database user | root |
| MYSQL_PASSWORD | Database password | root |
| MYSQL_HOST | Database host | localhost |
| MYSQL_PORT | Database port | 3306 |
| JWT_SECRET | JWT signing secret | (required) |
| PORT | Server port | 5000 |
| NODE_ENV | Environment | development |

## Sample Data

The seeder creates:
- Admin user: `admin@store.com` / `admin123` (email + password only)
- Test user: `user@store.com` / `user123` (email + password only)
- 5 categories (Electronics, Clothing, Home & Garden, Sports, Books)
- 10 sample products

## Admin Registration

To create a new admin user, use the register endpoint with role parameter:

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "newadmin@store.com",
    "password": "admin123",
    "role": "admin"
  }'
```

## Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Rate limiting
- CORS protection
- Helmet security headers
- Input validation and sanitization
- SQL injection protection via Sequelize

## Development

For development, the server runs on `http://localhost:5000` with hot reloading via nodemon.

## Production Deployment

1. Set `NODE_ENV=production`
2. Update CORS origins
3. Use a process manager like PM2
4. Set up reverse proxy (nginx)
5. Configure SSL certificates
6. Set up database backups

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the ISC License.
