import os
from dotenv import load_dotenv
from langchain_groq import ChatGroq

load_dotenv()
api_key = os.getenv("GROQ_API_KEY")

llm = ChatGroq(model="llama-3.3-70b-specdec", groq_api_key=api_key)

try:
    print("Testing Groq LLM Invoke...")
    response = llm.invoke("Explain the inventory reorder point in one sentence.")
    print(f"Success! Groq Answer: {response.content}")
except Exception as e:
    print(f"FAILED: {e}")
