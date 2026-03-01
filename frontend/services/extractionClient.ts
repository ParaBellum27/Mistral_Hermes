/**
 * Client for AI extraction API endpoints
 */

export interface ExtractFieldValueRequest {
  transcript: string;
  fieldLabel: string;
}

export interface ExtractFieldValueResponse {
  value: string;
}

const FASTAPI_BASE_URL =
  process.env.NEXT_PUBLIC_FASTAPI_BASE_URL || "http://localhost:8000";

class ExtractionClient {
  async extractFieldValue(transcript: string, fieldLabel: string): Promise<string> {
    const response = await fetch(`${FASTAPI_BASE_URL}/api/extract-field-value`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        transcript,
        fieldLabel,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.detail || errorData.error || `Server error: ${response.status}`);
    }

    const data: ExtractFieldValueResponse = await response.json();
    return data.value;
  }
}

export const extractionClient = new ExtractionClient();
