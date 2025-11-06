const express = require('express');
const router = express.Router();
const admin = require('firebase-admin');

// Send a push notification
router.post('/send', async (req, res) => {
  const { token, title, body } = req.body;

  const message = {
    notification: {
      title: title,
      body: body,
    },
    token: token,
  };

  try {
    const response = await admin.messaging().send(message);
    res.status(200).send({ message: 'Notification sent successfully', response });
  } catch (error) {
    res.status(500).send({ message: 'Error sending notification', error });
  }
});

module.exports = router;
