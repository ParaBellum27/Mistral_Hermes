project description

Hermes is an AI-powered content creation platform that helps you create engaging LinkedIn posts by learning from successful creators. The app analyzes high-performing content, gathers context about your business, and generates personalized posts tailored to your voice and industry.

Setup instructions

# Create a virtual environment (one-time)
  python3 -m venv venv
  source venv/bin/activate

  # Install dependencies
  pip install -r app/requirements.txt

  # Run the backend
  # Set your Mistral API key (replace with your own secret)
  export MISTRAL_API_KEY=12DD0BAB-DD8E-43AD-9835-F1377E3B6202
  # Optional: override the default model
  # export MISTRAL_MODEL=mistral-large-latest
  uvicorn app.main:app --reload

  Terminal 2 — Frontend (Next.js on port 3000)

  cd /Users/Pierre/Desktop/github/hacknation_bak/frontend

  # Install dependencies (one-time)
  npm install

  # Run the frontend
  npm run dev

  Once both are running:
  - Frontend: http://localhost:3000
  - Backend API: http://localhost:8000

Login user id: pierre.gabaix@gmail.com
Login password id: pierre.gabaix@gmail.com

Notes
- AI provider is now Mistral (no OpenAI dependency). All chat/analysis/edit calls use `mistral-small-latest` by default.
- Text-to-speech now uses `gTTS` as a fallback (no extra API key). Requires internet access. Voice choices are accepted but map to the default gTTS English voice.
