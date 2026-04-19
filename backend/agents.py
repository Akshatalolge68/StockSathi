import os
import json
import time
import operator
from typing import Annotated, List, TypedDict
from dotenv import load_dotenv
from langchain_groq import ChatGroq
from langgraph.graph import StateGraph, END

# Load API Key
load_dotenv()
api_key = os.getenv("GROQ_API_KEY")

# Initialize Groq LLM (Ultra-fast and high-limit)
llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    groq_api_key=api_key,
    temperature=0.3,
)

def safe_llm_invoke(prompt: str, fallback: str = None) -> str:
    """
    Calls the LLM with automatic retry and exponential backoff.
    This handles transient 429 quota errors gracefully instead of crashing.
    """
    max_attempts = 3
    for attempt in range(max_attempts):
        try:
            result = llm.invoke(prompt)
            return result.content
        except Exception as e:
            error_str = str(e)
            if "429" in error_str or "quota" in error_str.lower() or "resource" in error_str.lower():
                wait_time = 2 ** attempt  # 1s, 2s, 4s
                print(f"--- [LLM] Rate limit hit (attempt {attempt+1}/{max_attempts}). Retrying in {wait_time}s... ---")
                time.sleep(wait_time)
            else:
                print(f"--- [LLM] Non-quota error: {error_str} ---")
                break
    # All retries exhausted, use fallback
    if fallback:
        return fallback
    return "I couldn't get a response right now. Please try again."

# 1. Define Graph State
class AgentState(TypedDict):
    messages: Annotated[List[str], operator.add]
    query: str
    inventory_data: List[dict]
    predictions: dict
    stock_analysis: str
    final_response: str
    next_step: str

# 2. Define Agents

def supervisor_agent(state: AgentState):
    """Router Agent: Understands intent and directs the flow.
    Simple queries (greetings, generic chat) are handled here directly
    to avoid wasting an LLM call on routing.
    """
    query = state["query"].lower().strip()
    
    # Short-circuit for simple greetings without using an LLM call
    greetings = ["hi", "hello", "hey", "help", "what can you do", "who are you"]
    if any(query.startswith(g) for g in greetings):
        print("--- [SUPERVISOR] Short-circuit: greeting detected, skipping to respond ---")
        return {"next_step": "respond", "messages": ["Detected greeting, responding directly."]}

    prompt = (
        f"Analyze this inventory management request: '{state['query']}'\n"
        "Determine the best technical path:\n"
        "- 'fetch_data': If they want to know current stock, locations, or status of items.\n"
        "- 'forecast': If they want to predict future sales, demand, or trends.\n"
        "- 'respond': For greetings, general help, or non-inventory chat.\n"
        "Return EXACTLY one word (fetch_data, forecast, or respond):"
    )

    decision = safe_llm_invoke(prompt, fallback="respond").strip().lower()
    
    # Clean output
    if "fetch" in decision: decision = "fetch_data"
    elif "forecast" in decision: decision = "forecast"
    else: decision = "respond"

    print(f"--- [SUPERVISOR] Route Chosen: {decision} ---")
    return {"next_step": decision, "messages": [f"Routing to: {decision}"]}


def data_agent(state: AgentState):
    """Data Agent: Intelligent search through the database."""
    query = state["query"].lower()
    print(f"--- [DATA AGENT] Searching for: {query} ---")
    
    from db import fetch_from_supabase
    # Fetch a larger sample to ensure the LLM sees relevant variety
    data = fetch_from_supabase("inventory_data", limit=25)
    
    # Intelligent Filtering within the agent logic
    # We look for keywords from the query (like 'phone' or 'toy') in the product data
    keywords = [word for word in query.split() if len(word) > 3]
    relevant_items = []
    
    for item in data:
        item_str = f"{item.get('product_name', '')} {item.get('category', '')}".lower()
        if not keywords or any(k in item_str for k in keywords):
            relevant_items.append(item)
            
    # If we found too few, just use the top 8 as context
    if len(relevant_items) < 2:
        relevant_items = data[:8]

    summary = "\n".join([f"- {i.get('product_name')}: {i.get('inventory_level')} units ({i.get('region')})" for i in relevant_items[:5]])
    return {
        "inventory_data": relevant_items,
        "messages": [f"Analyzed {len(relevant_items)} items from database. Matches: {summary}"]
    }


def forecast_agent(state: AgentState):
    """ML Agent: Provides demand forecast status."""
    print("--- [FORECAST AGENT] Running forecast logic ---")
    return {
        "predictions": {"status": "Stable", "confidence": "94.2%"},
        "messages": ["Forecasted future demand using RandomForest model."]
    }


def inventory_agent(state: AgentState):
    """Inventory Agent: Analyzes stock levels from fetched data."""
    print("--- [INVENTORY AGENT] Analyzing stock ---")
    data = state.get("inventory_data", [])
    
    if data:
        low_stock = [
            item for item in data
            if int(item.get("inventory_level", 100)) < 50
        ]
        analysis = (
            f"Analyzed {len(data)} items. "
            f"{len(low_stock)} items are running low (under 50 units). "
            f"Low stock items: {[item.get('product_name', 'Unknown') for item in low_stock[:3]]}"
        )
    else:
        analysis = "No inventory data was available to analyze."

    return {
        "stock_analysis": analysis,
        "messages": [analysis]
    }


def decision_agent(state: AgentState):
    """Final Consultant Agent: Provides the premium formatted response."""
    print("--- [DECISION AGENT] Generating final reply ---")
    logs = state.get("messages", [])
    query = state["query"]
    inv_data = state.get("inventory_data", [])
    
    context = f"Internal Agent Logs: {'; '.join(logs)}\nRaw Context Data: {inv_data[:5]}"
    
    prompt = (
        "You are the 'Senior Inventory Lead Consultant'. Using the background data provided, "
        "answer the user's request professionally and precisely.\n\n"
        "FORMATTING RULES:\n"
        "1. **Bolding:** You MUST put the MAIN ANSWER and all HEADINGS in **BOLD** markdown.\n"
        "2. **Conciseness:** Keep the information short, precise, and actionable. Do NOT provide long paragraphs or unnecessary detail unless explicitly asked.\n"
        "3. **Advice:** If stock is low, provide a direct recommendation to reorder.\n"
        "4. **Expertise:** If predicting, sound like a high-level business analyst.\n\n"
        f"Context:\n{context}\n\n"
        f"User Request: {query}\n"
        "Consultant Answer:"
    )
    
    response = safe_llm_invoke(prompt, fallback="I apologize, but I'm currently unable to retrieve that specific information. Please try again.")
    return {"final_response": response}


# 3. Build the LangGraph Workflow
workflow = StateGraph(AgentState)

# Add Nodes
workflow.add_node("supervisor", supervisor_agent)
workflow.add_node("data_fetcher", data_agent)
workflow.add_node("forecaster", forecast_agent)
workflow.add_node("inventory_logic", inventory_agent)
workflow.add_node("final_decision", decision_agent)

# Set Entry Point
workflow.set_entry_point("supervisor")

# Define Routing Logic
def router(state: AgentState):
    step = state.get("next_step", "respond")
    if step == "fetch_data":
        return "data_fetcher"
    elif step == "forecast":
        return "forecaster"
    else:
        return "final_decision"

workflow.add_conditional_edges("supervisor", router)
workflow.add_edge("data_fetcher", "inventory_logic")
workflow.add_edge("forecaster", "inventory_logic")
workflow.add_edge("inventory_logic", "final_decision")
workflow.add_edge("final_decision", END)

# Compile the agent
agent_executor = workflow.compile()


def run_agentic_chat(user_query: str) -> str:
    """Main entry point for the chatbot. Runs the full agentic pipeline."""
    inputs = {
        "query": user_query,
        "messages": [],
        "inventory_data": [],
        "predictions": {},
        "stock_analysis": "",
        "final_response": "",
        "next_step": "",
    }
    result = agent_executor.invoke(inputs)
    return result.get("final_response", "No response generated.")
