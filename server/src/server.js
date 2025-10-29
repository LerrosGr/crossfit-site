import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import { contactsCollection } from './db/model/formData.js';

dotenv.config();

const PORT = process.env.PORT;

export const setupServer = () => {
  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use(express.static('public'));

  app.post('/api/form', async (req, res, next) => {
    try {
      const contact = await contactsCollection.create(req.body);
      res.status(201).json({
        status: 201,
        message: 'Successfully created a contact!',
        data: contact,
      });
    } catch (err) {
      next(err);
    }
  });

  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    res.status(500).json({
      message: 'Something went wrong',
      data: err.message,
    });
  });

  app.listen(PORT, () => {
    console.log('Server is running');
  });
};
