// backend/scripts/cleanUsers.js
const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.sqlite');

db.serialize(() => {
  console.log('Before cleanup:');
  db.each("SELECT rowid, id, name, email, passwordHash FROM users", (err, row) => {
    if (err) console.error(err);
    else console.log(row);
  });

  db.run(`
    DELETE FROM users
     WHERE id IS NULL
        OR name IS NULL OR TRIM(name) = ''
        OR email IS NULL OR TRIM(email) = ''
        OR passwordHash IS NULL OR TRIM(passwordHash) = '';
  `, function(err) {
    if (err) console.error('Delete error', err);
    else console.log('Deleted rows:', this.changes);
  });

  db.run("DROP TABLE IF EXISTS users_backup", (err) => {
    if (err) console.error('Drop users_backup error', err);
    else console.log('Dropped users_backup (if it existed)');
  });

  db.each("SELECT rowid, id, name, email, passwordHash FROM users", (err, row) => {
    if (err) console.error(err);
    else console.log('Remaining:', row);
  });
});

db.close();
