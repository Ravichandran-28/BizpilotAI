import random
import secrets
from datetime import datetime, timedelta
from sqlalchemy.orm import Session
from backend.app.database import engine, Base, SessionLocal
from backend.app.models import (
    User, Region, Product, Customer, Sale, FraudRecord, 
    ForecastRecord, Recommendation, AIConversation
)
from backend.app.auth import get_password_hash

def seed_database():
    print("Initializing Database tables...")
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    
    db: Session = SessionLocal()
    
    try:
        print("Seeding Users & Roles...")
        user_profiles = [
            ("admin@enterprise.ai", "System Administrator", "Admin"),
            ("ceo@enterprise.ai", "Eleanor Vance (CEO)", "Executive"),
            ("analyst@enterprise.ai", "Marcus Vance (Lead Analyst)", "Business Analyst"),
            ("finance@enterprise.ai", "Sarah Jenkins (Finance Director)", "Manager")
        ]
        default_users = []
        for email, full_name, role in user_profiles:
            password = secrets.token_urlsafe(24)
            default_users.append(User(
                email=email,
                full_name=full_name,
                role=role,
                hashed_password=get_password_hash(password)
            ))
            print(f"Generated one-time password for {email}: {password}")
        db.add_all(default_users)
        
        print("Seeding 10 Regions...")
        region_names = [
            ("North America East", "NA-E", 2500000.0, "David Miller"),
            ("North America West", "NA-W", 2200000.0, "Jennifer Lopez"),
            ("Europe Central", "EU-C", 1800000.0, "Hans Gruber"),
            ("Europe UK & Ireland", "EU-UK", 1500000.0, "Claire Bennet"),
            ("Asia Pacific Japan", "APAC-JP", 2100000.0, "Kenji Sato"),
            ("Asia Pacific India", "APAC-IN", 1900000.0, "Ranjith Kumar"),
            ("Latin America", "LATAM", 1200000.0, "Carlos Silva"),
            ("Middle East & Africa", "MEA", 1400000.0, "Tariq Al-Mansoor"),
            ("Oceania", "OC-AU", 950000.0, "Liam Hemsworth"),
            ("Nordics", "EU-N", 1100000.0, "Freja Lind")
        ]
        regions = []
        for name, code, target, mgr in region_names:
            r = Region(name=name, code=code, target_revenue=target, manager_name=mgr)
            db.add(r)
            regions.append(r)
        db.commit()
        
        print("Seeding 500 Products...")
        categories = ["Cloud SaaS", "Enterprise Hardware", "Cybersecurity", "Analytics Software", "Consulting Services"]
        products = []
        for i in range(1, 501):
            cat = random.choice(categories)
            price = round(random.uniform(150.0, 4500.0), 2)
            cost = round(price * random.uniform(0.3, 0.65), 2)
            p = Product(
                name=f"{cat} Solution - Model {100 + i}",
                sku=f"SKU-{cat[:3].upper()}-{1000+i}",
                category=cat,
                price=price,
                cost=cost,
                stock_quantity=random.randint(5, 500),
                min_reorder_level=25,
                warehouse_location=f"Warehouse-{random.choice(['A', 'B', 'C', 'D'])}"
            )
            db.add(p)
            products.append(p)
        db.commit()
        
        print("Seeding 1,000 Customers...")
        first_names = ["Alex", "Jordan", "Taylor", "Morgan", "Sam", "Chris", "Pat", "Riley", "Casey", "Avery"]
        last_names = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez"]
        segments = ["VIP", "Regular", "At-Risk", "New"]
        
        customers = []
        for i in range(1, 1001):
            fn, ln = random.choice(first_names), random.choice(last_names)
            c = Customer(
                name=f"{fn} {ln}",
                email=f"{fn.lower()}.{ln.lower()}{i}@company.com",
                region_id=random.choice(regions).id,
                customer_segment=random.choice(segments),
                rfm_score=f"{random.randint(1,5)}-{random.randint(1,5)}-{random.randint(1,5)}",
                clv_score=round(random.uniform(1200.0, 25000.0), 2),
                churn_probability=round(random.uniform(0.02, 0.85), 2)
            )
            db.add(c)
            customers.append(c)
        db.commit()
        
        print("Seeding 10,000+ Sales Records...")
        start_date = datetime.now() - timedelta(days=365)
        sales_batch = []
        salespeople = ["Sarah Jenkins", "Michael Scott", "Jim Halpert", "Dwight Schrute", "Pam Beesly", "Direct Web"]
        
        for i in range(1, 10001):
            prod = random.choice(products)
            cust = random.choice(customers)
            qty = random.randint(1, 15)
            total = round(prod.price * qty, 2)
            cost_tot = round(prod.cost * qty, 2)
            profit = round(total - cost_tot, 2)
            order_date = start_date + timedelta(days=random.randint(0, 365), hours=random.randint(0, 23))
            
            s = Sale(
                order_number=f"ORD-2026-{10000+i}",
                customer_id=cust.id,
                product_id=prod.id,
                region_id=cust.region_id,
                salesperson_name=random.choice(salespeople),
                quantity=qty,
                unit_price=prod.price,
                total_amount=total,
                cost_amount=cost_tot,
                profit=profit,
                order_date=order_date,
                status="Completed"
            )
            sales_batch.append(s)
            if len(sales_batch) >= 2000:
                db.add_all(sales_batch)
                db.commit()
                sales_batch = []
                
        if sales_batch:
            db.add_all(sales_batch)
            db.commit()
            
        print("Seeding Fraud Records...")
        fraud_categories = ["Payment Anomaly", "High Velocity", "IP Mismatch", "Stolen Card Pattern"]
        fraud_records = []
        for i in range(1, 150):
            cust = random.choice(customers)
            amt = round(random.uniform(500.0, 25000.0), 2)
            risk = round(random.uniform(65.0, 99.5), 1)
            fraud_records.append(FraudRecord(
                transaction_id=f"TXN-FRD-{8000+i}",
                customer_id=cust.id,
                region_id=cust.region_id,
                amount=amt,
                risk_score=risk,
                fraud_probability=round(risk / 100.0, 2),
                is_flagged=risk > 75.0,
                fraud_category=random.choice(fraud_categories)
            ))
        db.add_all(fraud_records)
        
        print("Seeding Recommendations & Forecasts...")
        recs = [
            Recommendation(
                title="Increase Marketing Budget in Asia Pacific Region",
                category="Marketing",
                description="Asia Pacific generated 28% higher ROI per ad dollar. Reallocate $50,000 from West Region.",
                business_impact="+$180,000 Revenue",
                confidence_score=94.5,
                recommended_action="Increase Q3 ad budget in APAC by 25%.",
                status="Active"
            ),
            Recommendation(
                title="Promotional Liquidate of Slow Moving Hardware Stock",
                category="Inventory",
                description="Carrying costs for older server models are eroding operating margins by 1.8%.",
                business_impact="-$65,000 Holding Cost",
                confidence_score=89.2,
                recommended_action="Launch 15% discount for bulk renewals.",
                status="Active"
            )
        ]
        db.add_all(recs)
        db.commit()
        
        print("Seed completed successfully!")
    except Exception as e:
        db.rollback()
        print(f"Error seeding database: {e}")
        raise e
    finally:
        db.close()

if __name__ == "__main__":
    seed_database()
