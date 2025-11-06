const express = require('express');
const router = express.Router();
const admin = require('firebase-admin');

router.post('/login', async (req, res) => {
  const { idToken } = req.body;
  try {
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    const uid = decodedToken.uid;
    // You can add additional logic here to check user roles, etc.
    res.status(200).send({ message: 'Login successful', uid });
  } catch (error) {
    res.status(401).send({ message: 'Login failed', error });
  }
});

module.exports = router;
