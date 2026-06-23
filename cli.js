import { GoogleGenerativeAI } from "@google/generative-ai";
import * as readline from 'readline';

const apiKey = process.env.GCP_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

// eslint-disable-next-line no-undef
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const model = genAI.getGenerativeModel({ model: "gemini-pro" });
const chat = model.startChat();

const ask = () => {
    rl.question('\n\x1b[32mSiz:\x1b[0m ', async (msg) => {
        if (msg.toLowerCase() === 'exit') {
            console.log("\x1b[31mTerminal yopildi.\x1b[0m");
            return rl.close();
        }

        // eslint-disable-next-line no-undef
        process.stdout.write('\x1b[33mGemini o\'ylamoqda...\x1b[0m');

        try {
            const result = await chat.sendMessage(msg);
            // eslint-disable-next-line no-undef
            readline.clearLine(process.stdout, 0);
            // eslint-disable-next-line no-undef
            readline.cursorTo(process.stdout, 0);
            console.log(`\x1b[36mGemini:\x1b[0m ${result.response.text()}`);
        } catch (error) {
            console.log(`\n\x1b[31mXatolik yuz berdi:\x1b[0m`, error.message);
        }

        ask();
    });
};

console.log("\x1b[35m=== SMART MAHALLA AI TERMINAL ===\x1b[0m\nChiqish uchun 'exit' deb yozing.");
ask();