import * as net from 'node:net';
import * as readline from 'node:readline';

const host = process.env.TCP_HOST;
const portValue = process.env.TCP_PORT;
const port = Number(portValue);

if (!host || !portValue || !Number.isInteger(port) || port < 1 || port > 65535) {
  console.error('Set TCP_HOST and TCP_PORT to the server address provided in class.');
  process.exitCode = 1;
} else {
  const socket = net.createConnection({ host, port });
  let input: readline.Interface | undefined;

  socket.on('connect', () => {
    console.log(`Connected to ${host}:${port}.`);

    input = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
      prompt: 'Enter a message (Ctrl+C to quit): ',
    });

    input.prompt();

    input.on('line', (line) => {
      socket.write(`${line}\n`);
      input?.prompt();
    });

    input.on('close', () => {
      if (!socket.destroyed) {
        socket.end(() => socket.destroy());
      }
    });
  });

  socket.on('close', () => {
    input?.close();
    console.log('TCP connection closed.');
  });

  socket.on('error', (error) => {
    console.error(`TCP connection error: ${error.message}`);
    process.exitCode = 1;
    if (!socket.destroyed) {
      socket.destroy();
    }
  });
}