const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: "AIzaSyCeryOdn21QaV8hj661nO2b9GmoxRWm_VA"
});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "Explain how AI works in a few words",
  });
  console.log(response.text);
}

main();

async function generateCaption(base64ImageFile) {
  const contents = [{
    inlineData :{
      mimeType: "image/jpeg",
      data : base64ImageFile,
    }
  },{
    text:"Caption for this image."

  }];
  const response = await ai.models.generateContent({
    model:"gemini-2.5-flash",
    contents:contents,
    config:{
      systemInstruction:`
      You are an expert in genrating captions for images.
      You genrate single caption for the image.
      You caption should be short and concise.
      You use hashtags and emojis in the caption.
      `
    }
  });
  return response.text; 
}
module.exports  = generateCaption