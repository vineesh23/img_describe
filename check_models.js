const { GoogleGenerativeAI } = require("@google/generative-ai");

// PASTE YOUR KEY DIRECTLY HERE FOR THIS TEST
const genAI = new GoogleGenerativeAI("AIzaSyDJe87QDTgiVYPVKz80KSgzadnmYLDS-qw");

async function main() {
  try {
    // This will list all models available to your API key
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    console.log("Checking model access...");
    
    const result = await model.generateContent("Hello, are you there?");
    console.log("Success! Model is working.");
    console.log("Response: " + result.response.text());
    
  } catch (error) {
    console.log("\n--- ERROR FOUND ---");
    console.log(error.message);
    console.log("-------------------\n");
    
    if (error.message.includes("404")) {
      console.log("SUGGESTION: Your API key might be for a different model version.");
      console.log("Try changing 'gemini-1.5-flash' to 'gemini-pro' or 'gemini-1.0-pro' in your route.js file.");
    }
  }
}

main();