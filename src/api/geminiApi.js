import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = process.env.REACT_APP_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

export async function getSlideContent(prompt, currentSlides = []) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });
    
    // Create a structured prompt for slide generation
    const systemPrompt = currentSlides.length === 0
      ? `You are a presentation generator. Generate a structured presentation based on this prompt: "${prompt}"
      
Return ONLY a valid JSON object in this exact format:
{
  "slides": [
    {
      "title": "Slide Title",
      "content": "Slide content with bullet points using \\n• for bullets"
    }
  ]
}

Generate 5-7 slides with detailed, informative content.`
      : `Update the existing presentation with this new request: "${prompt}"

Current slides:
${JSON.stringify(currentSlides, null, 2)}

Return ONLY a valid JSON object with updated slides in the same format.`;

    const result = await model.generateContent(systemPrompt);
    const response = await result.response;
    const text = response.text();
    
    // Extract JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsedResponse = JSON.parse(jsonMatch[0]);
      return parsedResponse;
    }
    
    // Fallback if parsing fails
    return {
      slides: [
        {
          title: "Generated Presentation",
          content: text
        }
      ]
    };
    
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate slides. Please try again.");
  }
}
