from langchain_core.prompts import PromptTemplate

prompt = PromptTemplate(
    template="""
Answer the question using ONLY the context below.
If the answer is not in the context, say "I don't know."

Context:
{context}

Question: {question}
Answer:
""",
    input_variables=["context", "question"]
)
