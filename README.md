# Smart Inventory Management System using AI

> **AI-powered inventory optimization, demand forecasting, stock management, and chatbot assistant for retail businesses.**

This is a comprehensive, full-stack college project that intelligently automates inventory management. Instead of manually checking stock in Excel sheets or guessing future demand, this system analyzes historical sales data (a 73,000+ row retail dataset) and utilizes a **Multi-Agent AI architecture** to provide business owners with smart decision-making capabilities.

---

## 🌟 Key Features

1. **Intelligent Dashboard:** Real-time analytics showing total revenue, low-stock items, and category distribution directly from the database.
2. **Machine Learning Demand Forecasting:** Predicts future demand and recommends reorder quantities using a `RandomForestRegressor` trained on historical sales patterns (seasonality, holiday promotions, pricing).
3. **Multi-Agent AI Chatbot:** Talk directly to your database. Ask questions like *"Which products need reorder?"* and specialized LangGraph AI agents will fetch inventory limits, run forecast predictions, and provide business answers.
4. **Automated Inventory Tracking:** Automatically identifies items as "Low Stock", "Healthy", or "Overstock".

---

## 🏗️ Technology Stack

* **Frontend:** React (Vite) + Tailwind CSS + Next.js (Routing style)
* **Backend:** Python + FastAPI
* **Database:** Supabase (PostgreSQL)
* **AI / ML Layer:**
  * Data Processing: Pandas
  * Forecasting Model: Scikit-Learn (`RandomForestRegressor`)
  * Agentic Framework: LangChain + LangGraph
  * LLM Core: Google Gemini API

---

## 🧠 Multi-Agent Architecture

Instead of relying on a single AI prompt, this system utilizes a specialized **Multi-Agent Workflow** approach:
1. **Chatbot Agent:** Receives the user question and coordinates the workflow.
2. **Data Agent:** Queries the Supabase database for current inventory stock.
3. **Forecast Agent:** Passes historical data to the ML model to predict upcoming demand.
4. **Inventory Agent:** Compares current stock vs. predicted demand to detect shortages.
5. **Decision Agent:** Synthesizes the data into actionable business advice (e.g., *"Reorder 60 laptops immediately"*).

---

## 🚀 How to Run the Project Locally

To run this application on your local machine, you need to run **both** the frontend server and the backend API server simultaneously.

### 📝 Prerequisites
* **Node.js** (v18+) and `npm` installed.
* **Python** (v3.10+) installed (`pip` included).

### Step 1: Clone and Setup
Open your terminal in the main project folder.

### Step 2: Start the Python Backend (FastAPI)
The backend powers the Supabase database fetching, Machine learning models, and AI Chatbot.
```bash
# 1. Open a terminal and navigate to the backend directory
cd backend

# 2. Install the required Python packages
pip install fastapi uvicorn pandas scikit-learn

# 3. Start the FastAPI server
python -m uvicorn main:app --reload
```
*The backend will now be running at `http://127.0.0.1:8000`. You can view the API documentation at `http://127.0.0.1:8000/docs`.*

### Step 3: Start the React Frontend (Vite)
Open a **new** separate terminal window, keeping the backend terminal running in the background.
```bash
# 1. Navigate to the root directory of the project
# (Ensure you are outside of the /backend folder)

# 2. Install Javascript dependencies
npm install

# 3. Start the Vite development server
npm run dev
```
*The UI will now be accessible at `http://localhost:5173`.*

---

## 📁 Project Structure

```text
Project Root/
 ├── backend/                 # Python FastAPI server
 │    ├── main.py             # Main API routes (/predict, /chatbot, /dashboard)
 │    └── train_model.py      # ML Model training script (Phase 4 & 5)
 ├── dataset/                 # Raw data and database tools
 │    ├── retail_store_...csv # 73,000+ row historical dataset
 │    └── upload_to...py      # Python script used to inject dataset into Supabase
 └── src/                     # React/Vite Frontend
      ├── app/                # UI Components and Screens
      ├── styles/             # Tailwind CSS configurations
      └── supabaseClient.ts   # Connection interface to Supabase DB
```

---

*This project was developed to strongly demonstrate full-stack engineering combined with modern artificial intelligence patterns.*