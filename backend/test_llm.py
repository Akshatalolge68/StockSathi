import os
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI

load_dotenv()
api_key = os.getenv("GOOGLE_API_KEY")

llm = ChatGoogleGenerativeAI(model="gemini-2.0-flash", google_api_key=api_key)

try:
    print("Testing LLM Invoke...")
    response = llm.invoke("Say hello.")
    print(f"Success! Answer: {response.content}")
except Exception as e:
    print(f"FAILED: {e}")
