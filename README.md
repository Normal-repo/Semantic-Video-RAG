# yt_chatbot — Local RAG YouTube Chatbot

Small local repository providing a retrieval-augmented generation (RAG) chatbot for YouTube transcripts using a Chroma vector DB and an LLM.

Quick start

1. Create and activate a Python venv:

```bash
python -m venv .venv
.venv\Scripts\activate   # Windows
pip install -r requirements.txt
```

2. Add your OpenAI API key to a `.env` file at the project root:

```
OPENAI_API_KEY=your_api_key_here
```

3. Ingest data (if needed):

```bash
python ingest.py
```

4. Run the chatbot:

```bash
python main.py
```

Files of interest

- `ingest.py`: extract & index transcripts into `chroma_db/`
- `retriever.py`: query-time retrieval logic
- `rag_pipeline.py`: orchestration of retrieval + LLM
- `llm.py`: LLM wrapper
- `db.py`: local DB helpers
- `prompts.py`: prompt templates used by the pipeline

Notes

- Keep secrets out of source control; use `.env` or environment variables.
- If you rely on specific model/embedding versions, pin them in `requirements.txt` or record them in this README.
