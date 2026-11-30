"""
AgriMitra AI - Autonomous Bidding Agent Simulation Workflow
Orchestrates institutional corporate buyers competing in a live order book auction.
Agents:
 - ITC Choupal Agent (Value-seeking, high volume, aggressive increments)
 - Adani Agri Logistics Agent (Infrastructure backed, steady ladder)
 - Cargill India Foods Agent (Premium quality hunter, high bids for Grade-A)
 - Reliance Retail Fresh Agent (Direct consumer velocity, quick settlement)
"""

import time
import random
from typing import Dict, Any, List

class BiddingAgent:
    def __init__(self, buyer_id: str, name: str, strategy: str, max_budget_per_qtl: float):
        self.buyer_id = buyer_id
        self.name = name
        self.strategy = strategy
        self.max_budget_per_qtl = max_budget_per_qtl

    def generate_bid(self, current_highest_bid: float, min_price: float, quality_grade: str) -> Dict[str, Any]:
        """Compute competitive bid tick based on agent strategy profile."""
        if current_highest_bid >= self.max_budget_per_qtl:
            return None # Out of budget

        increment = 0.0
        if self.strategy == 'AGGRESSIVE':
            increment = random.choice([40.0, 60.0, 80.0, 100.0])
        elif self.strategy == 'QUALITY_HUNTER':
            increment = 75.0 if quality_grade == 'Grade A' else 25.0
        elif self.strategy == 'STEADY_LADDER':
            increment = random.choice([20.0, 30.0, 40.0])
        else:
            increment = 25.0

        new_bid_amount = round(current_highest_bid + increment, 2)
        if new_bid_amount > self.max_budget_per_qtl:
            new_bid_amount = self.max_budget_per_qtl

        return {
            'buyerId': self.buyer_id,
            'buyerName': self.name,
            'strategy': self.strategy,
            'amountPerQuintal': new_bid_amount,
            'timestamp': time.strftime('%Y-%m-%d %H:%M:%S')
        }

class BiddingWorkflowOrchestrator:
    def __init__(self):
        self.agents = [
            BiddingAgent('BUYER-ITC', 'ITC Choupal Sagar', 'AGGRESSIVE', 3450.0),
            BiddingAgent('BUYER-ADANI', 'Adani Agri Logistics', 'STEADY_LADDER', 3380.0),
            BiddingAgent('BUYER-CARGILL', 'Cargill India Foods', 'QUALITY_HUNTER', 3550.0),
            BiddingAgent('BUYER-RELIANCE', 'Reliance Retail Fresh', 'AGGRESSIVE', 3500.0)
        ]

    def simulate_auction_round(self, current_bid: float, quality_grade: str = 'Grade A') -> List[Dict[str, Any]]:
        """Simulate a dynamic round of bids placed by competitive agents."""
        bids_placed = []
        curr = current_bid

        # Shuffle agents to simulate realistic network latency
        random_agents = list(self.agents)
        random.shuffle(random_agents)

        for agent in random_agents:
            bid = agent.generate_bid(curr, 2800.0, quality_grade)
            if bid and bid['amountPerQuintal'] > curr:
                curr = bid['amountPerQuintal']
                bids_placed.append(bid)

        return bids_placed

if __name__ == "__main__":
    orchestrator = BiddingWorkflowOrchestrator()
    print("Simulating Autonomous Bidding Workflow for Grade A Sharbati Wheat (Starting @ ₹2,850/Qtl):")
    rounds = orchestrator.simulate_auction_round(2850.0, 'Grade A')
    for b in rounds:
        print(f" -> Bid by {b['buyerName']}: ₹{b['amountPerQuintal']}/Qtl [{b['strategy']}]")
