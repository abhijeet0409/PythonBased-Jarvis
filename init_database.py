"""Create an empty local command/contact database without bundled personal data."""
import sqlite3
from pathlib import Path

DB_PATH = Path(__file__).resolve().with_name("jarvis.db")

def initialize(path=DB_PATH):
    with sqlite3.connect(path) as db:
        db.executescript("""
            CREATE TABLE IF NOT EXISTS sys_command (id INTEGER PRIMARY KEY, name TEXT, path TEXT);
            CREATE TABLE IF NOT EXISTS web_command (id INTEGER PRIMARY KEY, name TEXT, url TEXT);
            CREATE TABLE IF NOT EXISTS contacts (id INTEGER PRIMARY KEY, name TEXT, mobile_no TEXT, email TEXT);
        """)

if __name__ == "__main__":
    initialize()
