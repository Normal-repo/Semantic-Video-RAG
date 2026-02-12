from .db import get_db

def get_retriever():
    db=get_db()
    retriever=db.as_retriever(search_type="mmr",search_kwargs={"k":3})
    return retriever