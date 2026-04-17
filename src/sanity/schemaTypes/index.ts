import { type SchemaTypeDefinition } from 'sanity';
import post from './post';
import user from './user';

export const schemaTypes = [user, post];

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [user, post],
};
