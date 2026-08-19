from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
from recommender import HybridEnsembleRecommender
from federated_aggregator import FederatedAggregator
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="PersonalizeHub Machine Learning Engine", version="1.0.0")

# In-memory recommendation models
recommender = HybridEnsembleRecommender()
aggregator = FederatedAggregator()

# Pydantic Schemas for requests
class PredictRequest(BaseModel):
    user: Dict[str, Any]
    items: List[Dict[str, Any]]
    interactions: List[Dict[str, Any]]
    context: Dict[str, Any]
    weights: Optional[Dict[str, float]] = None

class ExplainRequest(BaseModel):
    user: Dict[str, Any]
    item: Dict[str, Any]
    context: Dict[str, Any]

class BanditFeedbackRequest(BaseModel):
    context: Dict[str, Any]
    category: str
    clicked: bool

class AggregateRequest(BaseModel):
    updates: List[Dict[str, Any]]
    epsilon: Optional[float] = 1.0
    delta: Optional[float] = 1e-5

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "personal-ai-ml"}

@app.post("/predict")
def predict_recommendations(data: PredictRequest):
    try:
        recommendations = recommender.generate_hybrid_recommendations(
            target_user=data.user,
            all_items=data.items,
            all_interactions=data.interactions,
            context=data.context,
            weights=data.weights
        )
        return {"recommendations": recommendations}
    except Exception as e:
        logger.error(f"Prediction error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/explain")
def explain_recommendation(data: ExplainRequest):
    """
    Simulates SHAP-based feature importance explainability.
    """
    try:
        item = data.item
        user = data.user
        
        # Calculate mock SHAP feature contributions based on user interests
        genres = item.get("genres", [])
        user_interests = user.get("interests", {}).get(item.get("type", ""), [])
        
        overlap = set(genres).intersection(set(user_interests))
        
        features = []
        if overlap:
            features.append({"feature": "genre_similarity", "weight": 0.45, "text": f"Matches your preferred genres: {', '.join(overlap)}"})
        else:
            features.append({"feature": "genre_similarity", "weight": 0.1, "text": "Genre matches broad site trends"})
            
        features.append({"feature": "category_preference", "weight": 0.25, "text": f"Aligned with your {item.get('category')} browsing pattern"})
        
        # Temporal context contribution
        time_of_day = data.context.get("temporal", {}).get("timeOfDay", "evening")
        if time_of_day == "evening":
            features.append({"feature": "recency_time", "weight": 0.2, "text": "Perfect fit for evening relaxation hours"})
        else:
            features.append({"feature": "recency_time", "weight": 0.15, "text": "Suited for quick daytime check-in"})
            
        features.append({"feature": "trending_factor", "weight": 0.1, "text": "Highly popular in your location"})
        
        # Sort by weight
        features = sorted(features, key=lambda x: x["weight"], reverse=True)
        
        return {
            "type": "feature_importance",
            "reasons": features,
            "confidence": 0.85 if overlap else 0.60
        }
    except Exception as e:
        logger.error(f"Explain error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/bandit/feedback")
def update_bandit(data: BanditFeedbackRequest):
    try:
        time_of_day = data.context.get("temporal", {}).get("timeOfDay", "evening")
        device_type = data.context.get("device", {}).get("type", "mobile")
        
        recommender.bandit_recommender.update_priors(
            time_of_day=time_of_day,
            device_type=device_type,
            category=data.category,
            clicked=data.clicked
        )
        return {"status": "success", "message": f"Updated bandit state for {time_of_day} on {device_type}"}
    except Exception as e:
        logger.error(f"Bandit update error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/aggregate")
def aggregate_updates(data: AggregateRequest):
    try:
        global_weights = aggregator.aggregate_weights(
            client_updates=data.updates,
            dp_epsilon=data.epsilon,
            dp_delta=data.delta
        )
        return {"status": "success", "globalWeights": global_weights}
    except Exception as e:
        logger.error(f"Aggregation error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
