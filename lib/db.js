const Database = require("better-sqlite3");
const path = require("path");
const fs = require("fs");


const DB_PATH = path.join(
  process.cwd(),
  "data",
  "library.db"
);


function ensureDataDir(){

  const dir = path.dirname(DB_PATH);

  if(!fs.existsSync(dir)){
    fs.mkdirSync(dir, {recursive:true});
  }

}


let db;


function getDb(){

  if(db) return db;


  ensureDataDir();


  db = new Database(DB_PATH);


  db.pragma("journal_mode","WAL");


  db.exec(`

    CREATE TABLE IF NOT EXISTS profiles (

      id TEXT PRIMARY KEY,

      shelves TEXT NOT NULL,

      mood TEXT NOT NULL,

      pace TEXT NOT NULL,

      created_at TEXT NOT NULL

    );

  `);


  return db;

}


module.exports = {
  getDb
};