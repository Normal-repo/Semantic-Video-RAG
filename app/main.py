from rag_pipeline import add_video_to_db, just_retreive_query, rag_chain

add_video_to_db("rCt9DatF63I")
result=rag_chain.invoke("how to create github profile")
print(result)





