import re
from sentence_transformers import SentenceTransformer, CrossEncoder
import faiss
import numpy as np

embedding_model = SentenceTransformer('all-MiniLM-L6-v2')
reranker = CrossEncoder('cross-encoder/ms-marco-MiniLM-L-6-v2', max_length=512)

index = faiss.IndexFlatL2(384)
telecom_documents = []

def add_document(text):
    chunks = [text[i:i+500] for i in range(0, len(text), 500)]
    for chunk in chunks:
        embedding = embedding_model.encode([chunk])
        index.add(np.array(embedding, dtype=np.float32))
        telecom_documents.append(chunk)

def search(query, top_k=5):
    if index.ntotal == 0:
        return ["System is empty. Please wait for initial data load."]
        
    query_embedding = embedding_model.encode([query])
    initial_k = min(15, index.ntotal)
    distances, indices = index.search(np.array(query_embedding, dtype=np.float32), initial_k)
    
    initial_results = []
    for idx in indices[0]:
        if idx != -1:
            initial_results.append(telecom_documents[idx])
            
    if not initial_results:
        return []

    cross_inp = [[query, doc] for doc in initial_results]
    cross_scores = reranker.predict(cross_inp)
    
    scored_results = list(zip(cross_scores, initial_results))
    scored_results.sort(key=lambda x: x[0], reverse=True)
    
    final_top_k = scored_results[:top_k]
    return [res[1] for res in final_top_k]

def anonymize_telecom_data(text: str) -> str:
    text = re.sub(r'\b(?:\d{1,3}\.){3}\d{1,3}\b', '[REDACTED_IP]', text)
    text = re.sub(r'\b\d{15}\b', '[REDACTED_IMSI]', text)
    text = re.sub(r'\b([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})\b', '[REDACTED_MAC]', text)
    return text

add_document("3GPP TS 38.331 Rel 16: Radio Resource Control (RRC). RRC connection establishment failure is typically caused by poor signal quality (RSRP < -110 dBm) or high interference.")
add_document("O-RAN WG3: RIC (RAN Intelligent Controller) uses E2 interface to communicate with E2 Nodes (O-CU, O-DU). An E2 setup failure often indicates a network routing issue between Near-RT RIC and O-CU at IP 192.168.100.5.")
add_document("TeleQnA: The maximum channel bandwidth for FR1 in 5G NR is 100 MHz. For FR2, the maximum channel bandwidth is 400 MHz.")
add_document("TeleQnA: Numerology mu=1 corresponds to 30 kHz subcarrier spacing (SCS), widely used in FR1 mid-band deployments.")
add_document("Root Cause Analysis: High handover failure rate (HOFR) accompanied by 'Timer T304 Expiry' indicates the UE failed to connect to the target cell in time. Optimize A3 offset parameters for IMSI 310150123456789.")
