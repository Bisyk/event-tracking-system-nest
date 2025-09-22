## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## CLI Usage

To use the CLI for sending events to the server, navigate to the `cli` directory and run the following command:

```bash
$ cd cli
$ npm install
$ ts-node cli.ts send-event \
    -p <projectId> \
    -n <numberOfEvents> \
    -t <numberOfThreads> \
    -d <delay> \
    -k <apiKey>
```

**Options:**

- `-p`, `--projectId <projectId>`: The ID of the project to send events to
- `-n`, `--numberOfEvents <numberOfEvents>`: The number of events to send
- `-t`, `--numberOfThreads <numberOfThreads>`: The number of threads to use for sending events
- `-d`, `--delay <delay>`: The delay (in milliseconds) between sending events
- `-k`, `--apiKey <apiKey>`: The API key to use for authentication

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.
