AI Research Extraction Tool
Overview
This project is a small research assistant designed for analysts who work with earnings call transcripts and management commentary. Instead of behaving like a chatbot, the system reads a document and produces a structured research note that can be verified by the user. The goal is reliability rather than creativity.
Problem
Analysts typically spend a lot of time reading long transcripts to understand management sentiment, risks, and forward outlook. Generic AI chat tools can summarize text, but they often hallucinate or hide where the information came from. Because of that, the outputs are difficult to trust in a research workflow.
Solution
The application converts an uploaded transcript into a structured set of research signals. The output includes tone classification, confidence level, positives, concerns, forward guidance, operational signals, and growth initiatives. Each extracted point includes a direct quote from the document so the user can verify why the system produced that conclusion.
The system is designed to behave like an extraction engine rather than an assistant that answers open questions.
Key Design Choices
The model is constrained to return structured JSON instead of free text.
Every insight must include a supporting quote from the document.
If the document does not mention a topic, the system explicitly reports it as not mentioned.
The temperature is set to zero to keep outputs consistent across runs.
The backend only sends document content and never allows conversational follow-ups.
These decisions were made to reduce hallucinations and make the tool usable for real research work.
Tech Stack
Frontend: React with TailwindCSS
Backend: Node.js with Express
Model Provider: Groq using LLaMA 3.1 8B Instant
Document Parsing: pdf-parse and mammoth
Hosting: Vercel for frontend and Render for backend
How to Use
Upload a transcript file in txt, pdf, or docx format.
Click Run Analysis.
Review the structured output and expand evidence to verify each point.
Limitations
Very large documents are truncated to fit free hosting limits.
The first request may be slow because the backend sleeps on free hosting.
The tool works best with transcript style text rather than scanned PDFs.
Purpose
This project demonstrates how AI can be used as a controlled research tool instead of an open-ended conversational system. The emphasis is on traceability, repeatability, and analyst trust rather than generating natural language summaries.
