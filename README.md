# COFFEE LANG - Cross-Platform Coffee Shop Application

A comprehensive cross-platform coffee shop application built with Expo (React Native), PHP backend, and MySQL database. Supports Android, iOS, and Web from a single codebase.

## Features

### Customer Features
- Browse menu with categories and search
- Add products to cart with size selection
- Checkout with multiple payment methods (Cash, GCash, Maya, Card)
- Order tracking with real-time GPS
- Order history and status updates
- Loyalty points system
- Favorites and coupons
- Profile management

### Rider Features
- Accept/reject delivery requests
- Real-time GPS tracking
- Delivery status updates
- Earnings dashboard
- Online/offline status toggle

### Cashier Features
- View and process orders
- Order status management
- Walk-in order processing
- Queue management

### Admin Features
- Dashboard analytics
- Product and category management
- Inventory management
- User management (customers, riders, cashiers)
- Sales reports and revenue charts
- Coupon and discount management
- System settings

## Tech Stack

### Frontend
- **Expo (React Native)** - Cross-platform framework
- **TypeScript** - Type safety
- **Expo Router** - File-based routing
- **React Native Paper** - Material Design components
- **NativeWind** - Tailwind CSS for React Native
- **TanStack Query** - Data fetching and caching
- **Zustand** - State management
- **React Hook Form** - Form management
- **Axios** - HTTP client
- **Framer Motion** - Animations (Web)
- **React Native Reanimated** - Animations (Mobile)
- **React Three Fiber** - 3D graphics
- **React Native Maps** - Maps integration
- **Expo Location** - GPS tracking
- **Socket.IO Client** - Real-time communication

### Backend
- **PHP 8.x** - Server-side logic
- **MySQL** - Database
- **Apache (XAMPP)** - Web server
- **JWT** - Authentication
- **PDO** - Database abstraction

## Project Structure

```
COFFEE_LANG/
├── app/                      # Expo Router pages
│   ├── (tabs)/              # Tab navigation screens
│   ├── auth/                # Authentication screens
│   ├── admin/               # Admin dashboard
│   ├── rider/               # Rider dashboard
│   ├── cashier/             # Cashier dashboard
│   ├── product/             # Product details
│   ├── order/               # Order details
│   ├── tracking/           # Order tracking
│   ├── cart.tsx             # Shopping cart
│   ├── checkout.tsx         # Checkout process
│   ├── profile.tsx          # User profile
│   ├── store/               # Zustand stores
│   ├── services/            # API services
│   ├── hooks/               # Custom hooks
│   ├── types/               # TypeScript types
│   └── utils/               # Utility functions
├── backend/                 # PHP Backend
│   ├── api/                 # API endpoints
│   │   ├── auth/            # Authentication APIs
│   │   ├── admin/           # Admin APIs
│   │   ├── login.php
│   │   ├── register.php
│   │   ├── products.php
│   │   ├── categories.php
│   │   ├── cart.php
│   │   ├── orders.php
│   │   ├── payment.php
│   │   └── tracking.php
│   ├── config/              # Configuration files
│   │   ├── database.php
│   │   └── jwt.php
│   ├── middleware/          # Middleware
│   │   └── auth.php
│   └── uploads/             # File uploads
├── database/                # Database
│   └── database.sql         # MySQL schema
├── assets/                  # Static assets
│   ├── models/              # 3D models (.glb/.gltf)
│   ├── images/              # Product images
│   └── icons/               # App icons
├── package.json             # Dependencies
├── app.json                 # Expo configuration
├── tsconfig.json            # TypeScript configuration
├── tailwind.config.js       # Tailwind CSS configuration
└── README.md                # This file
```

## Setup Instructions

### Prerequisites

1. **Node.js** (v18 or higher)
2. **PHP 8.x** with XAMPP
3. **MySQL** with phpMyAdmin
4. **Expo CLI** (`npm install -g expo-cli`)
5. **Expo Go app** (for mobile testing)

### Database Setup

1. Start XAMPP and ensure Apache and MySQL are running
2. Open phpMyAdmin (http://localhost/phpmyadmin)
3. Import the database schema:
   ```bash
   # Import database/database.sql in phpMyAdmin
   ```
4. Verify the `coffee_lang` database is created with all tables

### Backend Setup

1. Configure database connection in `backend/config/database.php`:
   ```php
   private $host = "localhost";
   private $db_name = "coffee_lang";
   private $username = "root";
   private $password = "";
   ```

2. Update JWT secret in `backend/config/jwt.php`:
   ```php
   private $secret_key = "your-secret-key-change-this-in-production";
   ```

3. Ensure the backend API is accessible at `http://localhost/ordertaker/backend/api`

### Frontend Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Update API base URL in `app/services/api.ts`:
   ```typescript
   const API_BASE_URL = 'http://localhost/ordertaker/backend/api';
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. For mobile testing:
   - Install Expo Go app on your phone
   - Scan the QR code from the terminal
   - For Android emulator: Press 'a'
   - For iOS simulator: Press 'i'

5. For web testing:
   - Press 'w' to open in browser
   - Or visit http://localhost:19006

### Default Admin Account

- **Email:** admin@coffeelang.com
- **Password:** admin123

⚠️ **Important:** Change the default admin password in production!

## API Endpoints

### Authentication
- `POST /api/login.php` - User login
- `POST /api/register.php` - User registration

### Products
- `GET /api/products.php` - Get all products
- `GET /api/products.php?id={id}` - Get single product
- `POST /api/products.php` - Create product (admin)
- `PUT /api/products.php` - Update product (admin)
- `DELETE /api/products.php` - Delete product (admin)

### Categories
- `GET /api/categories.php` - Get all categories
- `POST /api/categories.php` - Create category (admin)
- `PUT /api/categories.php` - Update category (admin)
- `DELETE /api/categories.php` - Delete category (admin)

### Cart
- `GET /api/cart.php` - Get user's cart
- `POST /api/cart.php` - Add item to cart
- `PUT /api/cart.php` - Update cart item
- `DELETE /api/cart.php` - Remove item from cart

### Orders
- `GET /api/orders.php` - Get user's orders
- `GET /api/orders.php?id={id}` - Get single order
- `POST /api/orders.php` - Create order
- `PUT /api/orders.php` - Update order status

### Payment
- `POST /api/payment.php` - Process payment
- `GET /api/payment.php?order_id={id}` - Get payment status

### Tracking
- `POST /api/tracking.php` - Update rider location
- `GET /api/tracking.php?order_id={id}` - Get delivery tracking
- `GET /api/tracking.php?rider_id={id}` - Get rider location

### Admin
- `GET /api/admin/dashboard.php` - Get dashboard statistics

## Security Features

- JWT authentication with token expiration
- Password hashing with `password_hash()`
- Role-based access control (RBAC)
- PDO prepared statements (SQL injection protection)
- Input validation and sanitization
- CORS configuration
- Secure file uploads

## Real-Time Features

- Real-time order tracking with GPS
- Live rider location updates
- Push notifications for order status
- Socket.IO integration for real-time updates

## 3D Features

- Interactive 3D coffee models with React Three Fiber
- 360° rotation and zoom
- Auto-rotation and floating animations
- HDR lighting and realistic shadows
- Steam effects for hot drinks
- Ice effects for cold drinks

## Deployment

### Backend (XAMPP/Production Server)

1. Upload backend files to your server
2. Configure database credentials
3. Set proper file permissions
4. Configure SSL/HTTPS
5. Update API base URL in frontend

### Frontend (Expo)

1. Build for production:
   ```bash
   # For Android
   eas build --platform android
   
   # For iOS
   eas build --platform ios
   
   # For Web
   expo build:web
   ```

2. Deploy to app stores or web hosting

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is proprietary software. All rights reserved.

## Support

For support and issues, please contact the development team.

---

**COFFEE LANG** - Premium Coffee Experience
