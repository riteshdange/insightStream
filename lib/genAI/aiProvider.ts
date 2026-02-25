import {GoogleGenAI} from '@google/genai';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const genAI = new GoogleGenAI({apiKey: GEMINI_API_KEY});

export async function generateFromAI(systemPrompt:string,prompt:string){


const response = await genAI.models.generateContent({
    model:'gemini-3-flash-preview',
    contents:[
        {
            role: "user",
            parts:[{text:systemPrompt+"\nUser: "+prompt}]
        }
    ]
})
console.log(response)
return response.text ?? '';
}