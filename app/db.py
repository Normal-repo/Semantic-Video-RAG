from langchain_chroma import Chroma
from langchain_huggingface import HuggingFaceEmbeddings
from dotenv import load_dotenv
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
CHROMA_PATH = BASE_DIR / "chroma_db"

load_dotenv()

embeddings = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
    )


db=Chroma(
        collection_name="yt_transcripts",
        embedding_function=embeddings,
        persist_directory=str(CHROMA_PATH),

)
def get_db():
    return db


def video_exists(video_id):
    db = get_db()
    
    results = db.get(
        where={"video_id": video_id},
        limit=1
    )

    return len(results["ids"]) > 0


