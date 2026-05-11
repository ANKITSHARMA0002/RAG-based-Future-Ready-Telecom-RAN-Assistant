# RAG-based Future-Ready Telecom RAN Assistant

## Overview
This repository contains a Retrieval-Augmented Generation (RAG) application designed for telecom Radio Access Network (RAN) tasks. The system aims to automate and accelerate decision-making for root cause analysis, anomaly detection, and network optimization while preserving domain specificity, real-time performance, security, and explainability.

## Problem Statement
Telecom RANs are growing in complexity and scale, making tasks like root cause analysis, anomaly detection, and optimization increasingly difficult to manage with traditional tools. Manual intervention by Subject Matter Experts (SMEs) is still prevalent, leading to delays, inefficiencies, and scalability issues.

The goal of this project is to develop a RAG application tailored for telecom tasks (e.g., O-RAN, 3GPP specification understanding, 3GPP Q&A) that automates and accelerates decision-making while maintaining domain specificity, real-time feasibility, technical efficiency, security, and explainability.

## Key Expectations & Deliverables
- Domain-specific RAG system integrating telecom knowledge bases
- Use of public telecom datasets such as TeleQnA and O-RAN
- Support for multi-step reasoning for root cause analysis and anomaly detection
- Near real-time query processing with efficient retrieval and generation techniques
- Technical optimization for resource efficiency (RAM, GPU)
- Security and privacy compliance for telecom data
- Faithful, interpretable responses with source attribution and reasoning
- Working RAG application with demonstration use cases

## Target KPIs & Benchmarks
| Metric | Target |
| --- | --- |
| Mean Reciprocal Rank (MRR) | Above 75% |
| Top-k Accuracy | Above 85% |
| Accuracy | Above 80% |
| Recall | Above 85% |
| Faithfulness | Above 90% |

## Suggested Open Models and Datasets
- TeleQnA: 1,827 multiple-choice questions from 3GPP standard documents for domain-specific RAG training and evaluation.
- O-RAN Dataset: Real-world RAN data including logs, alarms, and performance metrics for anomaly detection and root cause analysis.
- Simu5G Data: Open-source synthetic 5G simulator data for failure scenario training.
- 3GPP Release 16 and 18 Documents: Technical specifications for building telecom knowledge bases.

## References
- https://github.com/netop-team/TeleQnA
- https://github.com/netop-team
- https://github.com/Ali-maatouk/Tele-LLMs

## Repository Contents
- `backend/` — Backend services and RAG integration
- `frontend/` — User interface and app logic
- `docs/` — Documentation and project artifacts
- `docker-compose.yml` — Container orchestration for local deployment
- `run_prototype.ps1` — Prototype startup script
