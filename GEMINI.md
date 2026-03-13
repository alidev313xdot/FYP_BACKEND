# GEMINI.md

## Project Overview
This is a Node.js/Express backend for an e-learning platform (FYP-Backend). It provides a RESTful API for user authentication, course management, lecture handling, and payment processing.

### Main Technologies
- **Runtime:** Node.js (ES Modules)
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (stored in HTTP-only cookies), Bcryptjs for password hashing, and OTP-based password reset via Nodemailer.
- **Media Management:** Cloudinary for cloud storage and Multer for local file handling.
- **Payments:** Integration with Stripe and Razorpay.
- **Validation:** `validator` library for email and input validation.

### Architecture
The project follows a modular MVC-like structure:
- `config/`: Configuration for DB, Cloudinary, Mail, and Token generation.
- `controller/`: Business logic for Auth, Course, and User entities.
- `middleware/`: Custom middlewares like `isAuth` for route protection and `multer` for file uploads.
- `model/`: Mongoose schemas for Course, Lecture, Purchase, and User.
- `routes/`: API endpoint definitions.
- `server.js`: Entry point of the application.

## Building and Running

### Prerequisites
- Node.js (v14+ recommended)
- MongoDB instance (local or Atlas)
- Cloudinary account
- SMTP server for emails (e.g., Gmail)

### Environment Variables
Create a `.env` file in the root directory with the following keys:
```env
PORT=5000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
EMAIL=your_email_for_nodemailer
PASSWORD=your_email_password
STRIPE_SECRET_KEY=your_stripe_secret
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

### Commands
- **Install Dependencies:** `npm install`
- **Run in Development:** `npm start` (uses `nodemon`)
- **Run in Production:** `node server.js`

## Development Conventions

### Coding Style
- **ES Modules:** Use `import/export` syntax instead of `require`.
- **Async/Await:** All database operations and external API calls should use `async/await` with `try-catch` blocks for error handling.
- **Response Format:** Controllers should consistently return JSON responses with appropriate HTTP status codes (e.g., 200 for success, 201 for creation, 400 for client errors, 500 for server errors).

### API Patterns
- **Authentication:** Protected routes should use the `isAuth` middleware.
- **Validation:** Validate user input (especially email and password) in the controller before processing.
- **File Uploads:** Use the `multer` middleware for handling multipart/form-data.

### Git Practices
- Do not commit `.env` files.
- Ensure `node_modules` is ignored.

## Future Considerations
- Implement more robust error handling middleware.
- Add unit and integration tests (none currently defined).
- Complete the Google Auth implementation.
