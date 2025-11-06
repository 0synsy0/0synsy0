const express = require('express');
const router = express.Router();
const admin = require('firebase-admin');
const db = admin.firestore();

// Create a new incident
router.post('/', async (req, res) => {
  try {
    const { type, location, description } = req.body;
    const incident = {
      type,
      location,
      description,
      timestamp: new Date(),
      responders: []
    };
    const docRef = await db.collection('incidents').add(incident);

    // Send notifications to responders
    const usersSnapshot = await db.collection('users').where('role', '==', 'responder').get();
    const tokens = [];
    usersSnapshot.forEach(userDoc => {
      const userData = userDoc.data();
      if (userData.fcmToken) {
        tokens.push(userData.fcmToken);
      }
    });

    if (tokens.length > 0) {
      const message = {
        notification: {
          title: 'Yeni Acil Durum!',
          body: `${type}: ${description}`,
        },
        tokens: tokens,
      };
      await admin.messaging().sendMulticast(message);
    }

    res.status(201).send({ id: docRef.id });
  } catch (error) {
    console.error('Error creating incident or sending notification:', error);
    res.status(500).send({ message: 'Failed to create incident', error: error.message });
  }
});

// Get all incidents
router.get('/', async (req, res) => {
  try {
    const snapshot = await db.collection('incidents').get();
    const incidents = [];
    snapshot.forEach(doc => {
      incidents.push({ id: doc.id, ...doc.data() });
    });
    res.status(200).send(incidents);
  } catch (error) {
    res.status(500).send({ message: 'Failed to get incidents', error });
  }
});

// Get a specific incident
router.get('/:id', async (req, res) => {
  try {
    const doc = await db.collection('incidents').doc(req.params.id).get();
    if (!doc.exists) {
      res.status(404).send({ message: 'Incident not found' });
    } else {
      res.status(200).send({ id: doc.id, ...doc.data() });
    }
  } catch (error) {
    res.status(500).send({ message: 'Failed to get incident', error });
  }
});

// Assign a responder to an incident
router.post('/:id/assign', async (req, res) => {
  try {
    const { responderId } = req.body;
    const incidentRef = db.collection('incidents').doc(req.params.id);
    await incidentRef.update({
      responders: admin.firestore.FieldValue.arrayUnion(responderId)
    });
    res.status(200).send({ message: 'Responder assigned successfully' });
  } catch (error) {
    res.status(500).send({ message: 'Failed to assign responder', error });
  }
});

module.exports = router;
