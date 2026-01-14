import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';
import path from 'path';

export async function POST(request: NextRequest) {
  try {
    const zai = await ZAI.create();

    // Read the price list image
    const imagePath = path.join(process.cwd(), 'public', 'harga-mobil.jpg');
    const imageBuffer = fs.readFileSync(imagePath);
    const base64Image = imageBuffer.toString('base64');
    const mimeType = 'image/jpeg';

    const prompt = `Analyze this car price list image and extract ALL prices for each Daihatsu car model shown.

Please return the data in this exact JSON format:
[
  {
    "name": "Car Model Name",
    "price": "Price in Indonesian format (e.g., Rp 150.000.000)",
    "type": "Car Type/Segment"
  }
]

Important:
- Extract every car model shown in the image
- Include all variants/trim levels if shown
- Keep the price format exactly as shown in the image
- Return ONLY valid JSON, no additional text
- If the image shows prices for multiple variants of the same model, include all variants`;

    const response = await zai.chat.completions.createVision({
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: prompt
            },
            {
              type: 'image_url',
              image_url: {
                url: `data:${mimeType};base64,${base64Image}`
              }
            }
          ]
        }
      ],
      thinking: { type: 'disabled' }
    });

    const content = response.choices[0]?.message?.content;

    // Try to parse JSON from the response
    let jsonData;
    try {
      // Try to extract JSON from the response (it might contain extra text)
      const jsonMatch = content?.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        jsonData = JSON.parse(jsonMatch[0]);
      } else {
        jsonData = JSON.parse(content || '{}');
      }
    } catch (e) {
      console.error('Failed to parse JSON:', content);
      jsonData = [];
    }

    return NextResponse.json({
      success: true,
      data: jsonData,
      rawResponse: content
    });
  } catch (error) {
    console.error('Price extraction error:', error);
    return NextResponse.json({
      success: false,
      error: (error as Error).message
    }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'Use POST to extract prices from the car price list image'
  });
}
