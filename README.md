# BoardCast TCP client

Connects to a class-provided TCP server and publishes messages entered in the terminal. Built as a small TypeScript course exercise using Node.js TCP and readline APIs.

## Usage

Provide the server hostname and port from class as environment variables, then start the client:

```bash
TCP_HOST=your-domain TCP_PORT=provided-port node tcp-client.ts
```

Enter messages at the prompt. The client sends each line over the same connection; press Ctrl+C to quit.

| Setting | Purpose |
|---|---|
| `TCP_HOST` | Hostname of the class-provided TCP server; do not include `https://` |
| `TCP_PORT` | Port number provided for the TCP server |

## Output

```text
$ TCP_HOST=server.example.edu TCP_PORT=12345 node tcp-client.ts
Connected to server.example.edu:12345.
Enter a message (Ctrl+C to quit): Hello, board!
Enter a message (Ctrl+C to quit): Another message
Enter a message (Ctrl+C to quit): ^C
TCP connection closed.
```

| Case | Behavior |
|---|---|
| Entered message | Sends the line to the server, followed by a newline |
| Multiple messages | Reuses the same TCP connection and sends lines in order |
| Missing or invalid endpoint | Prints a configuration message and exits with a failure status |
| Connection error | Prints the socket error, closes the client, and sets a failure status |
| Ctrl+C or closed input | Closes the input interface and TCP connection |

## Files

- `tcp-client.ts`: TCP connection, terminal input, message forwarding, and shutdown handling
- `tsconfig.json`: strict TypeScript configuration for the root-level client
- `package.json`: project metadata, type-check script, and development dependencies
- `package-lock.json`: npm dependency lockfile
- `bun.lock`: Bun dependency lockfile

## Development

```bash
npm install
npm run typecheck
```

Run the client with the hostname and port supplied in class. The project has no automated test suite; verify message delivery and connection behavior manually against the class server.

## Limitations

- The server hostname and port are not included in the project; provide them through `TCP_HOST` and `TCP_PORT` when starting the client.
- The client sends each message as a newline-terminated text line and assumes the server accepts that format.
- Running TypeScript directly with `node tcp-client.ts` requires a Node.js version that supports built-in TypeScript type stripping; otherwise use the TypeScript execution method specified for the course.