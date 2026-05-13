# Smart Office Entry System

A Node.js/Express application for managing smart office entry, attendance tracking, and token-based authentication.

## Project Structure

```
Smart_office_entry_sys/
├── index.js
├── package.json
├── README.md
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers
│   │   ├── authController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── roleMiddleware.js
│   ├── models/
│   │   ├── attendanceModel.js
│   │   └── userModel.js
│   ├── routes/
│   │   ├── authRoute.js
│   │   └── testRoute.js
│   ├── schemas/
│   │   └── userSchema.js
n│   ├── services/
│   └── utils/
│       ├── generateAccessToken.js
│       └── generateRefreshToken.js
```

## Summary

- `index.js` starts the Express server.
- `src/config/db.js` manages database connection.
- `src/controllers` contains request handlers.
- `src/middleware` contains authentication and role validation.
- `src/models` defines data models.
- `src/routes` maps endpoints to controllers.
- `src/schemas` defines request validation schemas.
- `src/utils` contains token generation helpers.
