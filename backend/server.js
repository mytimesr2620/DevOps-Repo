require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/db');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();
const port = process.env.PORT || 5000;

connectDB().catch((error) => {
  console.error(`MongoDB connection failed: ${error.message}`);
  process.exit(1);
});

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(morgan('dev'));

app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'employee-service-portal' }));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/employees', require('./routes/employeeRoutes'));
app.use('/api/leaves', require('./routes/leaveRoutes'));
app.use('/api/it-tickets', require('./routes/itTicketRoutes'));
app.use('/api/hr-requests', require('./routes/hrRequestRoutes'));
app.use('/api/profile-updates', require('./routes/profileUpdateRoutes'));
app.use('/api/announcements', require('./routes/announcementRoutes'));
app.use('/api/documents', require('./routes/documentRoutes'));
app.use('/api/holidays', require('./routes/holidayRoutes'));
app.use('/api/dashboard', require('./routes/dashboardRoutes'));
app.use('/api/my-requests', require('./routes/myRequestRoutes'));

app.use(notFound);
app.use(errorHandler);

app.listen(port, () => console.log(`API running on port ${port}`));
