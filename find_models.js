// PASTE YOUR API KEY HERE
const API_KEY = "AIzaSyDJe87QDTgiVYPVKz80KSgzadnmYLDS-qw"; 

const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`;

async function getModels() {
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    console.log("--- YOUR AVAILABLE MODELS ---");
    if (data.models) {
      data.models.forEach(model => {
        // We only care about models that support 'generateContent'
        if (model.supportedGenerationMethods && model.supportedGenerationMethods.includes("generateContent")) {
          console.log(model.name.replace("models/", ""));
        }
      });
    } else {
      console.log("No models found. Check your API Key.");
      console.log(data);
    }
  } catch (error) {
    console.error("Error fetching models:", error);
  }
}

getModels();