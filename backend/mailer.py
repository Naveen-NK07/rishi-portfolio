import smtplib
import os
from email.mime.text import MIMEText
from dotenv import load_dotenv

load_dotenv()

def send_review_email(name, email, rating, comment):
    sender = os.getenv("MAIL_USER")
    password = os.getenv("MAIL_PASS")
    receiver = os.getenv("MAIL_USER")  # send to yourself

    subject = f"New Review from {name}"
    body = f"""
    You received a new review on your portfolio website:

     Name: {name}
     Email: {email}
     Rating: {rating}
     Comment: {comment}
    """

    msg = MIMEText(body)
    msg["Subject"] = subject
    msg["From"] = sender
    msg["To"] = receiver

    try:
        with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:
            server.login(sender, password)
            server.send_message(msg)
        print(" Email sent successfully!")
    except Exception as e:
        print(" Email sending failed:", e)
