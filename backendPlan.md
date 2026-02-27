You are a senior backend architect.

Build a production-ready Flask + PostgreSQL backend for a fintech application called "SecureRetire".

IMPORTANT RULES:
- Clean architecture
- Service-layer separation
- Transparent and explainable logic
- JSON-only APIs
- No unnecessary features
- Hackathon-ready (stable > perfect)
- Log everything in audit trail
- No OAuth. JWT only.

----------------------------------
TECH STACK (MANDATORY)
----------------------------------

Framework:
- Flask

Database:
- PostgreSQL (Neon/Supabase compatible)
- SQLAlchemy + Flask-SQLAlchemy
- Flask-Migrate (Alembic)

Authentication:
- Flask-JWT-Extended
- bcrypt for password hashing
- cryptography for field encryption
- Role-based access (user/admin)

Security:
- Flask-CORS
- Login activity logging
- Suspicious login detection
- Withdrawal anomaly detection

Simulation:
- numpy
- pandas
- 100-run Monte Carlo
- 30-year projection

Environment:
- python-dotenv

----------------------------------
PROJECT STRUCTURE
----------------------------------

backend/
 ├─ app.py
 ├─ config.py
 ├─ models.py
 ├─ extensions.py
 ├─ routes/
 │   ├─ auth.py
 │   ├─ user.py
 │   ├─ simulation.py
 │   ├─ fraud.py
 │   ├─ dev.py
 ├─ services/
 │   ├─ risk_engine.py
 │   ├─ retirement_engine.py
 │   ├─ fraud_engine.py
 ├─ utils/
 │   ├─ encryption.py
 │   ├─ anomaly.py
 ├─ requirements.txt

----------------------------------
DATABASE MODELS
----------------------------------

User:
- id
- email
- password_hash
- role
- age
- income
- expenses
- savings
- dependents
- liabilities
- encrypted_health_data
- created_at

AuditLog:
- id
- user_id
- risk_score
- sustainability_score
- fraud_score
- event_type
- timestamp

LoginActivity:
- id
- user_id
- ip_address
- device_info
- timestamp

----------------------------------
AUTH APIs
----------------------------------

POST /auth/register
POST /auth/login

Return:
{
  access_token,
  refresh_token
}

- Password must be hashed with bcrypt.
- Implement JWT refresh tokens.
- Protect all non-auth routes.
- Implement role-based decorators.

----------------------------------
USER PROFILE API
----------------------------------

POST /user/profile
GET  /user/profile

Store:
age, income, expenses, savings, dependents, liabilities

Encrypt sensitive fields before storing.

----------------------------------
RISK ENGINE (services/risk_engine.py)
----------------------------------

Create rule-based risk scoring 0–100:

+20 if age < 35
+20 if income > expenses * 1.5
+20 if savings >= 12 * expenses
+20 if dependents == 0
+20 if liabilities == 0

Return:
{
  risk_score,
  risk_category,
  breakdown
}

Categories:
0–40 Conservative
41–70 Moderate
71–100 Aggressive

----------------------------------
RETIREMENT ENGINE (services/retirement_engine.py)
----------------------------------

Inputs:
- current corpus
- annual withdrawal
- inflation rate
- return rate

Logic:
- 100 Monte Carlo runs
- 30-year simulation
- Randomized annual return (normal distribution)
- Inflation-adjust expenses yearly
- Count survival %

Return:
{
  sustainability_score,
  best_case,
  median_case,
  worst_case,
  projection_array
}

Add:
- Stress test: 30% crash in year 1
- Life-event overrides:
   medical → withdrawal +20%, inflation +5%
   job_loss → income = 0 for 2 years

----------------------------------
OVESPENDING DETECTION
----------------------------------

If withdrawal growth > inflation + 5%:
  flag overspending

----------------------------------
FRAUD ENGINE (services/fraud_engine.py)
----------------------------------

Score 0–100 based on:

+25 weak password
+25 suspicious login
+25 withdrawal > 10% corpus
+25 multiple failed logins

Return:
{
  fraud_score,
  fraud_level
}

----------------------------------
SIMULATION ROUTES
----------------------------------

GET  /simulation/risk
POST /simulation/retirement
POST /simulation/life-event

----------------------------------
FRAUD ROUTE
----------------------------------

GET /fraud/score

----------------------------------
AUDIT TRAIL
----------------------------------

After EVERY:
- risk calculation
- retirement simulation
- life-event simulation
- fraud calculation

Insert record into AuditLog.

----------------------------------
DEV SAFETY
----------------------------------

POST /dev/seed-user
Creates demo user with sample financial data.

----------------------------------
QUALITY RULES
----------------------------------

- Use Blueprint structure
- Use proper error handling
- Return JSON responses only
- No print debugging
- No commented garbage
- Clear code comments
- Keep logic explainable

----------------------------------
OUTPUT FORMAT REQUIRED
----------------------------------

1. requirements.txt
2. config.py
3. models.py
4. services code
5. routes code
6. app.py
7. Example .env file
8. Instructions to run with Neon/Supabase

Generate complete working backend code.
Do not skip files.
Do not simplify architecture.
-------------------------------------------------------------------
## commands:
```
python -m venv venv

.\venv\Scripts\pip.exe install -r requirements.txt

.\venv\Scripts\python.exe -c "from app import app; print('App loaded OK'); print([rule.rule for rule in app.url_map.iter_rules()])"

.\venv\Scripts\python.exe -c "from app import app; [print(f'{rule.methods - {\"HEAD\", \"OPTIONS\"}} {rule.rule}') for rule in sorted(app.url_map.iter_rules(), key=lambda r: r.rule)]"

.\venv\Scripts\python.exe -c "from app import app; routes = [(str(rule.methods - {'HEAD','OPTIONS'}), rule.rule) for rule in sorted(app.url_map.iter_rules(), key=lambda r: r.rule)]; [print(m, r) for m, r in routes]"

.\venv\Scripts\python.exe -c "from app import app; [print(rule.rule, rule.methods) for rule in app.url_map.iter_rules() if not rule.rule.startswith('/static')]"

```

## DB-table creation
e:\hackathon\backend\venv\Scripts\python.exe -c "from app import app; from extensions import db; app.app_context().push(); db.create_all(); print('Tables created successfully')"
e:\hackathon\backend\venv\Scripts\python.exe -c "import psycopg2; conn = psycopg2.connect('postgresql://postgres:123456@localhost:5432/secureretire'); print('DB connected!'); conn.close()" 
