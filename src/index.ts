import express from 'express';
import { createHandler } from 'graphql-http/lib/use/express';
import mongoose from 'mongoose';
import { schema } from './graphql/schema';

const app = express();

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/bar_db')
  .then(() => console.log('🍃 MongoDB connecté'))
  .catch(err => console.error('Erreur Mongo:', err));

// On utilise le schéma exécutable qu'on a créé au-dessus
app.all('/graphql', createHandler({ schema }));

app.listen(4000, () => {
  console.log('🚀 Serveur prêt sur http://localhost:4000/graphql');
});