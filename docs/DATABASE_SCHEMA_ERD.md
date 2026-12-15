# Database Schema & Entity Relationship Diagram (ERD)

## Entity Relationship Diagram (Mermaid)

```mermaid
erDiagram
    USERS {
        int id PK
        string email
        string hashed_password
        string full_name
        string role
        boolean is_active
        datetime created_at
    }

    REGIONS {
        int id PK
        string name
        string code
        float target_revenue
        string manager_name
    }

    PRODUCTS {
        int id PK
        string name
        string sku
        string category
        float price
        float cost
        int stock_quantity
        int min_reorder_level
        string warehouse_location
    }

    CUSTOMERS {
        int id PK
        string name
        string email
        int region_id FK
        string customer_segment
        string rfm_score
        float clv_score
        float churn_probability
        datetime created_at
    }

    SALES {
        int id PK
        string order_number
        int customer_id FK
        int product_id FK
        int region_id FK
        string salesperson_name
        int quantity
        float unit_price
        float total_amount
        float profit
        datetime order_date
        string status
    }

    FRAUD_RECORDS {
        int id PK
        string transaction_id
        int customer_id FK
        int region_id FK
        float amount
        float risk_score
        float fraud_probability
        boolean is_flagged
        string fraud_category
        datetime created_at
    }

    RECOMMENDATIONS {
        int id PK
        string title
        string category
        string description
        string business_impact
        float confidence_score
        string recommended_action
        string status
        datetime created_at
    }

    REGIONS ||--o{ CUSTOMERS : contains
    REGIONS ||--o{ SALES : locations
    CUSTOMERS ||--o{ SALES : places
    PRODUCTS ||--o{ SALES : includes
    CUSTOMERS ||--o{ FRAUD_RECORDS : initiates
```

---

## Detailed Relational Schema

### 1. `users` Table
- `id` (INTEGER, Primary Key, Auto Increment)
- `email` (VARCHAR, Unique, Indexed)
- `hashed_password` (VARCHAR)
- `full_name` (VARCHAR)
- `role` (VARCHAR: 'Admin', 'Executive', 'Business Analyst', 'Manager')
- `is_active` (BOOLEAN, Default: TRUE)

### 2. `sales` Table
- `id` (INTEGER, Primary Key)
- `order_number` (VARCHAR, Unique, Indexed)
- `customer_id` (INTEGER, FK -> customers.id)
- `product_id` (INTEGER, FK -> products.id)
- `region_id` (INTEGER, FK -> regions.id)
- `salesperson_name` (VARCHAR)
- `quantity` (INTEGER)
- `unit_price` (FLOAT)
- `total_amount` (FLOAT)
- `profit` (FLOAT)
- `order_date` (DATETIME, Indexed)

### 3. `customers` Table
- `id` (INTEGER, Primary Key)
- `name` (VARCHAR)
- `email` (VARCHAR)
- `region_id` (INTEGER, FK -> regions.id)
- `customer_segment` (VARCHAR: 'VIP', 'Regular', 'At-Risk', 'New')
- `rfm_score` (VARCHAR: e.g. '5-5-5')
- `clv_score` (FLOAT)
- `churn_probability` (FLOAT)

### 4. `fraud_records` Table
- `id` (INTEGER, Primary Key)
- `transaction_id` (VARCHAR, Unique)
- `customer_id` (INTEGER, FK -> customers.id)
- `amount` (FLOAT)
- `risk_score` (FLOAT: 0.0 - 100.0)
- `fraud_probability` (FLOAT: 0.0 - 1.0)
- `is_flagged` (BOOLEAN)
- `fraud_category` (VARCHAR)
