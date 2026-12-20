# Student Registration: FastAPI + MySQL + React

1. MySQL: run the CREATE DATABASE / CREATE USER lines from the guide (Step 1).
2. Backend:
   cd backend
   python -m venv .venv && source .venv/bin/activate   (Windows: .venv\Scripts\activate)
   pip install -r requirements.txt
   copy .env.example to .env and set your password
   uvicorn main:app --reload        -> http://localhost:8000/docs
3. Frontend (new terminal):
   cd frontend
   copy .env.example to .env
   npm install
   npm run dev                      -> http://localhost:5173


source ~/.nvm/nvm.sh
nvm use
npm run dev