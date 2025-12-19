import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function POST(req) {
  try {
    // 1. Parse the incoming form data
    const formData = await req.formData();
    const file = formData.get("image");

    if (!file) {
      return NextResponse.json({ error: "No image found" }, { status: 400 });
    }

    // 2. Convert the file to a format Gemini accepts (base64)
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64Image = buffer.toString("base64");

    // 3. Initialize the model (Gemini 1.5 Flash is fast and good for images)
// Use the specific stable version 'gemini-1.5-flash-001'
// 'gemini-flash-latest' points to the stable 1.5 Flash model which has high limits
const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

    // 4. Send image and prompt to Gemini
    const result = await model.generateContent([
      "Describe this image in detail.",
      {
        inlineData: {
          data: base64Image,
          mimeType: file.type,
        },
      },
    ]);

    const description = result.response.text();

    // 5. Return the result
    return NextResponse.json({ description });

  } catch (error) {
    console.error("Error processing image:", error);
    return NextResponse.json({ error: "Failed to analyze image" }, { status: 500 });
  }
}