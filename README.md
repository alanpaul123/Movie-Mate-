# 🎬 MovieMate

MovieMate is a web app to manage your movie and TV show collection. Users can add items, track progress, add reviews, and filter their collection. Built with **React** (frontend) and **Flask + SQLite** (backend).


## 🚀 Features

### Frontend
1) Add movies or TV shows with details (title, director, genre, platform, image)
2) Track progress for TV shows (episodes watched)
3) Add rating, review, and personal notes
4) Filter by type (Movie/TV Show), status (Wishlist/Watching/Completed), and platform
5) Responsive and clean UI using **Tailwind CSS**
6) Displays images in a card layout with reviews, ratings, and notes


### Backend
1) RESTful API using **Flask**
2) SQLite database with SQLAlchemy ORM
3) CRUD operations for items:
  1) `POST /items` – Add a new item
  2) `GET /items` – List all items (with optional filters)
  3) `GET /items/<id>` – Get a single item
  4) `PUT /items/<id>` – Update an item
  5) `DELETE /items/<id>` – Delete an item
4) Track progress for TV shows (`POST /items/<id>/progress`)
5) Add ratings, reviews, and notes (`POST /items/<id>/review`)
6) CORS enabled for frontend integration


## ⚡ Setup

### Backend (Flask)
1. Clone the repo and navigate to the backend folder:
   ```bash
   git clone <repo-url>
   cd backend
2. Create and activate a virtual environment:
        python -m venv venv
        source venv/bin/activate   # Linux/macOS
        venv\Scripts\activat

3. Install dependencies:
    pip install -r requirements.txt

💻 Tech Stack

Frontend: React, Tailwind CSS

Backend: Flask, Flask-SQLAlchemy, Flask-CORS

Database: SQLite