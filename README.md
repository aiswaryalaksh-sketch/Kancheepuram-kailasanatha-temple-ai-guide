# Kailasanatha Temple AI Voice Guide

A starter full-stack prototype for a voice-first temple heritage kiosk.

## What is included
- Browser kiosk UI (HTML/CSS/JavaScript) with visitor personas, topic prompts, typed questions, browser speech input/output where supported.
- FastAPI backend with a transparent demo knowledge retriever.
- Curated starter knowledge files with source URLs and evidence labels.
- Dialogflow CX design notes and webhook contract.
- Architecture, setup, safety, and test documentation.

## Important status
This is a **local prototype**, not a deployed production system. It does not yet connect to Google Cloud Speech-to-Text, Text-to-Speech, Dialogflow CX, Vertex AI, or a production vector database. The backend currently retrieves from a small local starter knowledge set and returns source metadata. Historical statements must be checked against primary sources and page-level references before public use.

## Requirements
- Python 3.10+
- A modern browser (Chrome recommended)
- Internet access is not required for typed questions; browser speech features may require a supported browser and secure context.

## Run locally
From this folder:

```bash
python -m venv .venv
# Windows:
.venv\Scripts\activate
# macOS/Linux:
source .venv/bin/activate

pip install -r backend/requirements.txt
uvicorn backend.app:app --reload
```

Then open `http://127.0.0.1:8000`.

The FastAPI app serves the kiosk frontend and `/api/ask`.

## Demo behavior
- Choose a visitor persona.
- Select a topic or type a question.
- Use the microphone button if browser speech recognition is supported.
- Answers are retrieved from the local starter knowledge set. Unsupported questions return an insufficient-evidence response.

## Next integration steps
1. Review and expand the source corpus, recording exact page/section references and usage rights.
2. Replace `backend/rag_service.py` with a managed retrieval service (for example Vertex AI Search / RAG Engine or another approved vector store).
3. Add Dialogflow CX session handling and connect its webhook to the backend.
4. Add managed Speech-to-Text and Text-to-Speech for consistent kiosk behavior.
5. Conduct field testing for accents, background noise, accessibility, privacy, and response latency.
6. Obtain temple-authority permissions and image licences before installation.

## Security
Do not place service-account keys, API keys, or secrets in frontend files. Keep credentials in server-side environment variables or a managed secret store.
