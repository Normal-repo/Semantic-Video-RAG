from youtube_transcript_api import YouTubeTranscriptApi, TranscriptsDisabled
from langchain_text_splitters import RecursiveCharacterTextSplitter
from .db import get_db


def get_transcript(video_id):
    try:
        api = YouTubeTranscriptApi()   # ✅ create instance

        transcript_list = api.fetch(video_id, languages=["en"])
        # getting text from dic we get from api
        transcript = " ".join(chunk.text for chunk in transcript_list)
        return transcript
        

    except TranscriptsDisabled:
        print("Transcripts are disabled for this video.")
    

def split_text(text,video_id):
    text_splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
    chunks = text_splitter.create_documents([text])

    for doc in chunks:
        doc.metadata={"video_id": video_id}
    return chunks



def ingest(video_id):
    db=get_db()
    transcript=get_transcript(video_id)

    if(transcript):
        chunks=split_text(transcript,video_id)
        db.add_documents(chunks)
        return True
        