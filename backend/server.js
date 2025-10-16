const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads')); // serve uploaded images

// MongoDB connection
mongoose.connect('mongodb+srv://nathisha:nathisha@cluster0.cus5s.mongodb.net/lifearabbill', {

  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.log(err));

// Routes
const InvoiceRoutes = require('./routes/InvoiceRoutes');
const creditRoutes = require('./routes/creditroute');
const debitRoutes = require('./routes/debitroute');

app.use('/api/invoice', InvoiceRoutes);
app.use('/api/credit', creditRoutes);
app.use('/api/debit', debitRoutes);


// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));