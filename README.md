# 🛒 SmartShelf AI ✨

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![WebGL](https://img.shields.io/badge/WebGL-990000?style=for-the-badge&logo=webgl&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)
![MongoDB](https://img.shields.io/badge/MongoDB-%234ea94b.svg?style=for-the-badge&logo=mongodb&logoColor=white)
![YOLO](https://img.shields.io/badge/YOLO-00FFFF?style=for-the-badge&logo=YOLO&logoColor=black)

**SmartShelf AI** is an advanced, high-fidelity retail intelligence platform developed for the **DAIICT Hackathon (Problem Statement 2: Smart Retail Shelf Intelligence)**. It transforms ordinary retail cameras into modern revenue engines using state-of-the-art WebGL interfaces, real-time Computer Vision pipelines, and intelligent stockout forecasting, directly mitigating the global $1 trillion out-of-stock and overstocking dilemma.

Built with performance, aesthetics, and reliability as top priorities, SmartShelf AI boasts a 60fps cinematic dashboard suitable for enterprise retail management.

---

## 🆕 Latest Updates (April 2026)

### 🌍 Multilingual Coverage Strengthened
*   Full section-level language coverage improved for **English, Hindi, and Gujarati** across Dashboard, Pipeline, Innovation, Forecasting, HITL, and explain modals.
*   Fallback/override behavior refined so partially translated sections still render complete content correctly.

### 📊 Explanation Experience Upgraded
*   KPI and chart explain modals now provide **richer, decision-focused narratives** instead of short placeholder text.
*   Explanations were improved for all major dashboard KPI and graph entries.

### ✅ UI Text Quality Fixes
*   Fixed mojibake/corrupted emoji-prefixed labels in analysis and HITL headings.
*   Kept all translation keys and runtime logic intact while correcting display text.

### 📡 Real-Time Shelf Visibility Stability
*   Active alerts list in the Monitoring section now uses an **internally scrollable feed**, preventing layout over-expansion as entries increase.

---

## 🌟 Key Features

### 🧠 Real-Time AI Computer Vision Pipeline
*   **YOLO11s & ResNet50 Architecture**: Analyzes live camera feeds and images to accurately detect product bounding boxes and classify exact SKUs.
*   **Frame-by-Frame Video Processing**: Robust support for continuous video monitoring and temporal analysis for moving retail environments.

### 🔁 Seamless Human-in-the-Loop (HITL) Integration
*   **Live Staff Review Queue**: Detections flow directly into a sophisticated UI where staff can definitively confirm or reject YOLO model predictions.
*   **Adaptive Self-Learning**: The accuracy dashboard tracks system improvements over time as human input automatically reinforces the model's training data.

### 🤖 Intelligent AI Co-Pilot (Powered by Groq LLM)
*   **Context-Aware Chatbot**: Interact directly with your retail data and inventory via a responsive conversational interface perfectly integrated into the main pipeline.
*   **Multilingual Support**: Supports queries in English, Hindi, and Gujarati, dynamically retrieving real-time data on stockouts and misplacements.

### 🚨 Enterprise-Grade Email Alerting
*   **Smart SMTP Notifications**: Professionally designed HTML alerts are sent reliably tracking critical operational events.
*   **Spam Defenses**: Strict system rules limit notifications to **3 maximum per user session**, backed by a 5-minute intelligent cooldown deduplication logic and robust multi-retry networking.

### 📉 Demand Forecasting & Replenishment
*   **Intelligent Prediction**: Ensembles Prophet and LightGBM models trained on historical POS data, promotional calendars, and seasonal patterns for pinpoint time-series accuracy.
*   **Automated Restocking**: Generates replenishment orders detailing suggested quantities and timing to strictly minimize both stockouts and overstock.

### 🌍 Multilingual Ecosystem
*   **Full Context Localization**: Instantly toggle the entire UI, backend validation errors, and API payloads across English, Hindi, and Gujarati.

### 💎 Premium Hardware-Accelerated UI/UX
*   **Stable GSAP Animations**: Rigorous Web Vitals control including an optimized `TextType` engine explicitly engineered to prevent visual layout shifts during data streaming.
*   **Interactive Magic Bento Grid**: Dashboard grids track mouse positions to create 60fps spotlight glowing bounds while custom shaders execute on WebGL canvases persistently under the DOM.

---

## 🏗 System Architecture

The overarching data flow from physical cameras to our cinematic frontend dashboard operates via a scalable **10-Collection MongoDB NoSQL Schema**, providing an optimal balance of structural rigidity and fast-moving transactional flexibility required to handle extensive YOLO video streams.

```mermaid
graph TD
    A[Store Optical/CCTV Cameras] -->|RTSP / Media Feed| B(FastAPI Integration Layer)
    B -->|Frames| C{Computer Vision AI Engine}

    C -->|YOLO11s Detection| D[Product Bouding Box & SKU Matching]
    C -->|ResNet50| E[Deep Planogram Comparison]

    D --> F[Detected Live Shelf State]
    E -->|Validation| F

    G[Historical Sales & Events] -->|Prophet + LightGBM| H[Demand Forecasting Engine]

    F -->|Real-Time Inventory Updates| I[(10-Collection MongoDB Cluster)]
    H -->|Replenishment Suggestions| I

    I -->|WebSocket/Polling| J[Intelligent Alert Pipeline Capped at 3/sess]
    J -->|Push Notifications/SMTP| K[Store Associates / Staff]

    K -->|Human-in-the-Loop Feedback| I

    I -->|REST APIs| L(React/Vite Visual Data Engine)

    L --> M[WebGL Dashboard & Analytics]
    L --> N[Shelf Heatmaps]
    L --> O[LLM Groq Co-Pilot Chat]
```

---

## 🛠 Tech Stack

### Frontend Architecture
*   **Framework**: React 19, Vite
*   **Animations & 3D**: GSAP (`quickTo` + core plugins), custom CSS Layout-Shift Handlers
*   **Performance**: IntersectionObservers for unblocking GPU resources off-screen

### Backend & Machine Learning
*   **API Runtime**: Python (FastAPI, Uvicorn)
*   **Database**: MongoDB Atlas Cluster
*   **Computer Vision**: YOLO11s (Detection), ResNet50 (Classification), OpenCV
*   **Time-Series Forecasting**: Prophet, LightGBM, scikit-learn
*   **LLM Integration**: Groq API Client

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/en/) (v18+) and Python 3.10+ installed.

### 1. Start up the Frontend
```bash
git clone https://github.com/Shrey-Panwala/tic-tech-toe-dau.git
cd tic-tech-toe-dau
npm install
npm run dev
```
Navigate to `http://localhost:5173` to explore the frontend UI experience.

### 2. Boot the AI Backend Pipeline
To handle image/video YOLO requests, run the backend server. Operations require an `.env` file containing API keys and runtime config.
```bash
cd backend
copy .env.example .env
pip install -r requirements.txt
python main.py
```

*Note: Ensure your `GROQ_API_KEY` is provisioned in `backend/.env` for Co-Pilot integration.*
*Note: Ensure your MongoDB connection string `MONGO_URI` is configured correctly.*

---

**Built with ❤️ for the DAIICT Smart Retail Hackathon**
