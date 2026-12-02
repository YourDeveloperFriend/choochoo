# Choo Choo Games

## About

[Choo Choo Games](https://www.choochoo.games) is a free, open-source website for playing train games.

## Contributors

Special thanks to all the [contributors](https://github.com/YourDeveloperFriend/choochoo/graphs/contributors) who help make this project what it is!

## Development

Please submit [issues](https://github.com/YourDeveloperFriend/choochoo/issues) and [pull requests](https://github.com/YourDeveloperFriend/choochoo/pulls).

### Quick Start with Docker Compose (Recommended)

The easiest way to get started is using Docker Compose. This will start the service and watch for changes.

```bash
docker-compose up --watch
```

Visit http://localhost:3001 to see the application.
This will seed your local development database with users `user1`, `user2`, ..., `user8`.
You can login with any of these users using `password` as the password.

#### Rebuilding Containers

When you need to rebuild the Docker containers (after pulling updates, merging branches, or changing dependencies):

```bash
docker-compose down
docker-compose up --build --watch
```

**Note:** 
- If you encounter port conflicts, check for existing services with `lsof -i :PORT_NUMBER`

### Manual Setup

Alternatively, you can set up services manually.

To run locally, you should start a local postgres and redis instance.
With docker you can run:

```
docker run -d --name choochoo-pg -p 5432:5432 -e POSTGRES_PASSWORD=choochoo -e POSTGRES_USER=choochoo postgres:latest 
docker run -d --name choochoo-redis -p 6379:6379 redis:latest
```

Create and source an environment variable with something like the following:

```
export NODE_ENV=development
export POSTGRES_URL=postgresql://choochoo:choochoo@localhost:5432/choochoo
export REDIS_URL=redis://localhost:6379
export SESSION_SECRET=foobar
```

Apply database migrations with `npm run migrate`, then seed the database with `npm run dev-seed`.
You can then start up a server with `npm run dev`.

## Ratings Data Attribution

Map player-count ratings are derived from community-maintained sources:

- BoardGameGeek discussion and source list: https://boardgamegeek.com/thread/2930352/article/41563109#41563109
- Community spreadsheet: https://docs.google.com/spreadsheets/d/1zrBKRb3I3SJX2EvinB2U5D_wt0LPWMYAMf1FYeeq9fY/edit?gid=0#gid=0

