// Runs once, when the data volume is created for the first time.
const databaseName = 'gaminglab-db';
const appDb = db.getSiblingDB(databaseName);

appDb.createCollection('users');
appDb.createCollection('ratings');

appDb.users.createIndex({ email: 1 }, { unique: true });
appDb.users.createIndex({ username: 1 }, { unique: true });
appDb.ratings.createIndex({ user: 1, game: 1 }, { unique: true });
