 How to Run
1. Set up your .env
bash
cp .env.example .env
# Edit .env with your Neon or Supabase connection string:
# Neon:     postgresql://user:pass@ep-xxx.us-east-2.aws.neon.tech/dbname?sslmode=require
# Supabase: postgresql://postgres:pass@db.xxx.supabase.co:5432/postgres
2. Generate an encryption key
bash
python -c "from cryptography.fernet import Fernet; print(Fernet.generate_key().decode())"
# Paste the output into ENCRYPTION_KEY in .env
3. Install dependencies
bash
python -m venv venv
.\venv\Scripts\activate     # Windows
pip install -r requirements.txt
4. Initialize the database
bash
flask db init
flask db migrate -m "initial"
flask db upgrade
5. Run the server
bash
flask run --debug
# Or for production:
gunicorn app:app
6. Seed demo data
bash
curl -X POST http://localhost:5000/dev/seed-user
# Demo credentials: demo@secureretire.com / Demo@12345!
🏗️ Architecture Highlights
Service-layer separation — All business logic lives in services/, routes are thin controllers
Transparent scoring — Every risk/fraud score includes a full breakdown array explaining every rule
Audit trail — Every engine computation inserts an immutable 

AuditLog
 record
Field encryption — Health data is Fernet-encrypted at rest
JWT-only auth — Access + refresh token pattern, no OAuth
Role-based access — 

role_required()
 decorator for admin-only routes
Neon/Supabase ready — pool_pre_ping handles serverless cold starts