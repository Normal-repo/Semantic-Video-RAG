from .retriever import get_retriever
from .ingest import ingest 
from .db import video_exists
from .prompts import prompt
from .llm import get_model
from langchain_core.output_parsers import StrOutputParser
from langchain_core.runnables import RunnablePassthrough


model=get_model()
retriever=get_retriever()

    
def add_video_to_db(video_id):

    if video_exists(video_id):
        print("Video already ingested.")
        return False
    
    return ingest(video_id)

def just_retreive_query(query):
    
    results=retriever.invoke(query)
    return results


def format_docs(docs):
    return "\n\n".join(doc.page_content for doc in docs)


rag_chain=(
    {
    "context":retriever | format_docs,
    "question":RunnablePassthrough()
    }
    |prompt
    | model
    | StrOutputParser()

)