
import sqlite3
import os

DATABASE = os.environ.get("DATABASE_PATH", "greetings.db")

def get_connection():
    connection = sqlite3.connect(DATABASE)
    connection.row_factory = sqlite3.Row
    return connection

def init_db():
    connection = get_connection()

    connection.execute("""
        CREATE TABLE IF NOT EXISTS greetings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            share_id TEXT UNIQUE NOT NULL,
            sender_name TEXT NOT NULL,
            receiver_name TEXT NOT NULL,
            message TEXT NOT NULL,
            theme TEXT NOT NULL,
            password_hash TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    # Add creator key to existing databases if missing
    columns = [
        row["name"]
        for row in connection.execute(
            "PRAGMA table_info(greetings)"
        ).fetchall()
    ]

    if "creator_key_hash" not in columns:
        connection.execute("""
            ALTER TABLE greetings
            ADD COLUMN creator_key_hash TEXT
        """)

    connection.commit()
    connection.close()


if __name__ == "__main__":
    init_db()
    print("Database updated successfully!")

