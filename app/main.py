from .rag_pipeline import add_video_to_db, just_retreive_query, rag_chain
from .schema_api import linky, questions
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Enable CORS for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins (you can restrict this to specific domains)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/ingest_video_link")
def ingest_video_link(video_link: linky):
    try:
        result = add_video_to_db(video_link.video_id)

        if result:
            return {"message": "Video ingested successfully."}
        else:
            return {"message": "Video already ingested."}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
        
@app.post("/ask_question")
def reply(question:questions):
    try:
        result=rag_chain.invoke(question.query)
        return {"answer":result}
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


