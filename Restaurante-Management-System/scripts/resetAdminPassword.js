import { readFile, writeFile } from "node:fs/promises";
import { createInterface } from "node:readline";
import { stdin, stdout } from "node:process";
import bcrypt from "bcryptjs";

if (!stdin.isTTY || !stdout.isTTY) {
  console.error("Run this helper in an interactive terminal.");
  process.exitCode = 1;
} else {
  const envPath = new URL("../.env", import.meta.url);
  const rl = createInterface({ input: stdin, output: stdout });
  const writeToOutput = rl._writeToOutput.bind(rl);
  let hideInput = false;

  rl._writeToOutput = (text) => {
    if (!hideInput) writeToOutput(text);
  };

  const ask = (prompt) => new Promise((resolve) => {
    rl.question(prompt, resolve);
  });

  const askSecret = (prompt) => new Promise((resolve) => {
    stdout.write(prompt);
    hideInput = true;
    rl.question("", (answer) => {
      hideInput = false;
      stdout.write("\n");
      resolve(answer);
    });
  });

  try {
    const envText = await readFile(envPath, "utf8");
    const emailMatch = envText.match(/^\s*ADMIN_EMAIL\s*=\s*(.*)\s*$/m);
    const currentEmail = emailMatch?.[1].trim().replace(/^["'](.*)["']$/, "$1") || "";
    const enteredEmail = await ask(`Admin sign-in email${currentEmail ? ` [${currentEmail}]` : ""}: `);
    const email = (enteredEmail.trim() || currentEmail).toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error("Enter a valid admin email address.");
    }

    const password = await askSecret("New password (at least 12 characters): ");
    const confirmation = await askSecret("Confirm new password: ");
    if (password.length < 12) {
      throw new Error("The new password must be at least 12 characters long.");
    }
    if (Buffer.byteLength(password, "utf8") > 72) {
      throw new Error("The new password must be no more than 72 UTF-8 bytes.");
    }
    if (password !== confirmation) {
      throw new Error("The passwords do not match.");
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const newline = envText.includes("\r\n") ? "\r\n" : "\n";
    const lines = envText.split(/\r?\n/);
    let emailUpdated = false;
    let hashUpdated = false;

    const updatedLines = lines.map((line) => {
      if (/^\s*ADMIN_EMAIL\s*=/.test(line)) {
        emailUpdated = true;
        return `ADMIN_EMAIL=${email}`;
      }
      if (/^\s*ADMIN_PASSWORD_HASH\s*=/.test(line)) {
        hashUpdated = true;
        return `ADMIN_PASSWORD_HASH=${passwordHash}`;
      }
      return line;
    });

    if (!emailUpdated) updatedLines.push(`ADMIN_EMAIL=${email}`);
    if (!hashUpdated) updatedLines.push(`ADMIN_PASSWORD_HASH=${passwordHash}`);

    await writeFile(envPath, updatedLines.join(newline), "utf8");
    console.log("Admin email and password hash updated in .env. Restart the server before signing in.");
  } catch (error) {
    console.error(`Could not reset admin credentials: ${error.message}`);
    process.exitCode = 1;
  } finally {
    rl.close();
  }
}
