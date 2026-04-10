import { GoogleGenAI } from "@google/genai";

async function run() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const response = await fetch("https://global-control.s3.wasabisys.com/1ab1efea_baee_4c64_a56e_33723bb39bf5");
  const buffer = await response.arrayBuffer();
  const base64 = Buffer.from(buffer).toString("base64");
  
  const res = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: {
      parts: [
        { inlineData: { data: base64, mimeType: "image/png" } },
        { text: "Extract all the text from this image exactly as it appears, preserving the structure and sections." }
      ]
    }
  });
  console.log(res.text);
}
run().catch(console.error);
