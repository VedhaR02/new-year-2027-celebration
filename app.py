
from flask import Flask, render_template, request, redirect, url_for, session
from database import init_db, get_connection
import secrets
import hashlib
import os

app = Flask(__name__)

app.secret_key = os.environ.get("SECRET_KEY")

if not app.secret_key:
    raise RuntimeError("SECRET_KEY environment variable is missing!")

init_db()


def hash_creator_key(key):
    return hashlib.sha256(key.encode()).hexdigest()


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/create", methods=["GET", "POST"])
def create_greeting():

    if request.method == "GET":
        return redirect(url_for("home") + "#create")

    sender = request.form.get("sender", "").strip()
    receiver = request.form.get("receiver", "").strip()
    message = request.form.get("message", "").strip()

    if not sender or not receiver or not message:
        return render_template(
            "index.html",
            error="Please fill in all fields."
        )

    if len(sender) > 60 or len(receiver) > 60:
        return render_template(
            "index.html",
            error="Names must contain 60 characters or less."
        )

    if len(message) > 2000:
        return render_template(
            "index.html",
            error="Message is too long."
        )

    if "creator_key" not in session:
        session["creator_key"] = secrets.token_urlsafe(32)

    creator_key_hash = hash_creator_key(session["creator_key"])

    share_id = secrets.token_urlsafe(16)

    connection = get_connection()

    try:
        # Existing database columns theme and password_hash
        # are retained for compatibility with the current database.
        connection.execute("""
            INSERT INTO greetings
            (
                share_id,
                sender_name,
                receiver_name,
                message,
                theme,
                password_hash,
                creator_key_hash
            )
            VALUES (?, ?, ?, ?, ?, ?, ?)
        """, (
            share_id,
            sender,
            receiver,
            message,
            "gold",
            "",
            creator_key_hash
        ))

        connection.commit()

    finally:
        connection.close()

    share_url = url_for(
        "view_greeting",
        share_id=share_id,
        _external=True
    )

    return render_template(
        "index.html",
        share_url=share_url
    )


@app.route("/g/<share_id>")
def view_greeting(share_id):

    connection = get_connection()

    try:
        greeting = connection.execute(
            "SELECT * FROM greetings WHERE share_id = ?",
            (share_id,)
        ).fetchone()

    finally:
        connection.close()

    if greeting is None:
        return "Greeting not found!", 404

    # Show the complete main website with the personalized letter.
    return render_template(
        "index.html",
        greeting=greeting
    )


@app.route("/my-greetings")
def my_greetings():

    creator_key = session.get("creator_key")

    if not creator_key:
        return render_template(
            "my_greetings.html",
            greetings=[]
        )

    creator_key_hash = hash_creator_key(creator_key)

    connection = get_connection()

    try:
        greetings = connection.execute("""
            SELECT share_id, sender_name, receiver_name, theme, created_at
            FROM greetings
            WHERE creator_key_hash = ?
            ORDER BY id DESC
        """, (creator_key_hash,)).fetchall()

    finally:
        connection.close()

    return render_template(
        "my_greetings.html",
        greetings=greetings
    )


if __name__ == "__main__":
    app.run(debug=False)
