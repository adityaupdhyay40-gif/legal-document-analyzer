import OpenAI from 'openai'

// Mock data for when OpenAI API key is not available
const getMockData = (text) => {
  // Simple detection based on keywords
  let documentType = 'Other'
  if (text.toLowerCase().includes('loan') || text.toLowerCase().includes('lender') || text.toLowerCase().includes('borrower')) {
    documentType = 'Loan Agreement'
  } else if (text.toLowerCase().includes('land') || text.toLowerCase().includes('property') || text.toLowerCase().includes('plot')) {
    documentType = 'Land Document'
  } else if (text.toLowerCase().includes('business') || text.toLowerCase().includes('company') || text.toLowerCase().includes('registration')) {
    documentType = 'Business Registration'
  } else if (text.toLowerCase().includes('government') || text.toLowerCase().includes('govt') || text.toLowerCase().includes('ministry')) {
    documentType = 'Government Document'
  }

  // Calculate a mock risk score based on text length and keywords
  let riskScore = Math.min(30 + Math.floor(Math.random() * 40), 100)
  if (text.toLowerCase().includes('penalty') || text.toLowerCase().includes('fine') || text.toLowerCase().includes('forfeit')) {
    riskScore = Math.min(riskScore + 20, 100)
  }

  return {
    document_type: documentType,
    summary_hindi: 'यह दस्तावेज़ एक कानूनी समझौता है जिसमें महत्वपूर्ण शर्तें और शर्तें शामिल हैं। कृपया सभी खंडों को ध्यान से पढ़ें और यदि आवश्यक हो तो कानूनी सलाह लें।',
    summary_english: 'This document appears to be a legal agreement containing important terms and conditions. Please review all clauses carefully and seek legal advice if necessary.',
    key_clauses: [
      'Terms and conditions section',
      'Payment or obligation details',
      'Dispute resolution mechanism',
      'Termination clauses',
      'Liability and indemnification'
    ],
    risk_points: [
      'Review penalty clauses carefully',
      'Check for hidden fees or charges',
      'Verify all parties involved',
      'Ensure compliance with local laws'
    ],
    risk_score: riskScore.toString(),
    gov_links: [
      { title: 'Ministry of Law and Justice', url: 'https://lawmin.gov.in/' },
      { title: 'Consumer Protection', url: 'https://consumeraffairs.nic.in/' },
      { title: 'Legal Services Authority', url: 'https://nalsa.gov.in/' }
    ],
    legal_tip: 'Always read the fine print and understand all terms before signing any legal document. Consider consulting a lawyer for complex agreements.'
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { text } = req.body

  if (!text || !text.trim()) {
    return res.status(400).json({ error: 'Document text is required' })
  }

  const openaiApiKey = process.env.OPENAI_API_KEY

  // If no API key, return mock data
  if (!openaiApiKey) {
    console.log('OpenAI API key not found, using mock data')
    const mockData = getMockData(text)
    return res.status(200).json(mockData)
  }

  try {
    const openai = new OpenAI({
      apiKey: openaiApiKey,
    })

    const prompt = `You are LegalMitra, an AI trained to analyze Indian legal documents.

Analyze the following document text and provide a comprehensive analysis.

Document Text:
${text}

Identify:
1. Type of document (Loan / Land / Business / Government / Other)
2. Give a simple bilingual summary (Hindi + English)
3. List important clauses
4. Detect risk/fraud points
5. Assign a risk score (0–100)
6. Suggest related government resources

Output clean JSON with:
{
  "document_type": "",
  "summary_hindi": "",
  "summary_english": "",
  "key_clauses": [""],
  "risk_points": [""],
  "risk_score": "",
  "gov_links": [{"title": "", "url": ""}],
  "legal_tip": ""
}

Return ONLY valid JSON, no additional text or markdown formatting.`

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are LegalMitra, an AI assistant specialized in analyzing Indian legal documents. Always respond with valid JSON only.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.3,
      max_tokens: 1500,
    })

    const responseText = completion.choices[0].message.content.trim()

    // Try to parse JSON from response (handle markdown code blocks if present)
    let jsonData
    try {
      // Remove markdown code blocks if present
      const cleanedText = responseText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()
      jsonData = JSON.parse(cleanedText)
    } catch (parseError) {
      console.error('Failed to parse OpenAI response:', parseError)
      console.error('Response text:', responseText)
      // Fall back to mock data if parsing fails
      const mockData = getMockData(text)
      return res.status(200).json(mockData)
    }

    // Ensure all required fields are present
    const result = {
      document_type: jsonData.document_type || 'Other',
      summary_hindi: jsonData.summary_hindi || 'विश्लेषण उपलब्ध नहीं है।',
      summary_english: jsonData.summary_english || 'Analysis not available.',
      key_clauses: Array.isArray(jsonData.key_clauses) ? jsonData.key_clauses : [],
      risk_points: Array.isArray(jsonData.risk_points) ? jsonData.risk_points : [],
      risk_score: jsonData.risk_score || '50',
      gov_links: Array.isArray(jsonData.gov_links) ? jsonData.gov_links : [],
      legal_tip: jsonData.legal_tip || 'Always consult a qualified lawyer for important legal matters.',
    }

    return res.status(200).json(result)
  } catch (error) {
    console.error('OpenAI API error:', error)
    // Fall back to mock data on error
    const mockData = getMockData(text)
    return res.status(200).json(mockData)
  }
}





