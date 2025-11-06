const express = require('express');
const admin = require('firebase-admin');

const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const app = express();
const port = process.env.PORT || 3000;

const authRoutes = require('./routes/auth');
const incidentRoutes = require('./routes/incidents');
const notificationRoutes = require('./routes/notifications');

app.use(express.json());
app.use('/auth', authRoutes);
app.use('/incidents', incidentRoutes);
app.use('/notifications', notificationRoutes);

app.get('/', (req, res) => {
  res.send('AFAD Disaster Management API');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
