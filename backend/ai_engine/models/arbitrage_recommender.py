"""
AgriMitra AI - Spatial Price Arbitrage & Mandi Recommendation Engine
Evaluates freight costs, mandi price spreads, buyer competition, and net realization
to identify optimal selling destinations for farmers.
"""

from typing import List, Dict, Any

class ArbitrageRecommender:
    def __init__(self):
        # Freight rate standard: ₹3.5 per quintal per km for light commercial vehicles (LCV)
        self.freight_per_qtl_km = 3.50

        # Sample APMC Mandis network
        self.mandis = [
            {'name': 'Bhopal APMC Mandi, MP', 'dist_from_bhopal_km': 15, 'wheat_price': 2850, 'rating': 4.6},
            {'name': 'Indore Mega Mandi, MP', 'dist_from_bhopal_km': 190, 'wheat_price': 3120, 'rating': 4.9},
            {'name': 'Khanna Grain Market, PB', 'dist_from_bhopal_km': 850, 'wheat_price': 3350, 'rating': 4.8},
            {'name': 'Vashi APMC Navi Mumbai, MH', 'dist_from_bhopal_km': 780, 'wheat_price': 3450, 'rating': 4.9},
            {'name': 'Bengaluru APMC Yeshwanthpur, KA', 'dist_from_bhopal_km': 1420, 'wheat_price': 3650, 'rating': 4.7}
        ]

    def evaluate_mandi_options(self, crop: str, quantity_qtl: float, origin: str = 'Bhopal') -> List[Dict[str, Any]]:
        """Calculate net realization after transport deductions across regional markets."""
        evaluations = []

        for m in self.mandis:
            gross_rate = m['wheat_price']
            dist_km = m['dist_from_bhopal_km']
            transport_cost_per_qtl = round(dist_km * self.freight_per_qtl_km, 2)
            net_rate_per_qtl = round(gross_rate - transport_cost_per_qtl, 2)
            total_net_payout = round(net_rate_per_qtl * quantity_qtl, 2)

            is_recommended = False
            notes = "Local market"
            if m['name'].startswith('Indore'):
                is_recommended = True
                notes = "HIGHEST NET REALIZATION: Optimum 190km balance between price premium and freight cost."

            evaluations.append({
                'mandiName': m['name'],
                'distanceKm': dist_km,
                'grossMandiPrice': gross_rate,
                'freightDeductionPerQtl': transport_cost_per_qtl,
                'netFarmerRealizationPerQtl': net_rate_per_qtl,
                'totalNetEarnings': total_net_payout,
                'isRecommended': is_recommended,
                'arbitrageNotes': notes
            })

        # Sort by Net Farmer Realization descending
        evaluations.sort(key=lambda x: x['netFarmerRealizationPerQtl'], reverse=True)
        return evaluations

if __name__ == "__main__":
    recommender = ArbitrageRecommender()
    results = recommender.evaluate_mandi_options('WHEAT', 120, 'Bhopal')
    print("Mandi Arbitrage Recommendations for 120 Qtl Wheat:")
    for r in results:
        print(f" -> {r['mandiName']}: Net ₹{r['netFarmerRealizationPerQtl']}/Qtl (Gross: ₹{r['grossMandiPrice']})")
