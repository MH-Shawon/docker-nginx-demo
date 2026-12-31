```

Then open http://localhost

Only Nginx (port 80) is exposed. The app and database ports stay
inside the Docker network.

## Stop it

```bash
docker compose down
```

Data survives restarts in the `pgdata` volume. To delete the data too:

```bash
docker compose down -v
```

## Environment

| Variable | Example |
| --- | --- |
| `DATABASE_URL` | `postgres://demo:demo_password@db:5432/demo_db` |

Inside Docker the app reaches PostgreSQL by the service name `db`,
not `localhost`. See `.env.example`.

## Architecture

Browser -> Nginx (80) -> Next.js app (3000) -> PostgreSQL (5432, internal only)