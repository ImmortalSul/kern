import { TypoConsultation } from "../types";

export const getTypographicConsultation = async (brandDescription: string): Promise<TypoConsultation | null> => {
  try {
    const response = await fetch('/api/consult', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ brandDescription }),
    });

    if (!response.ok) {
      console.error("API Error:", response.statusText);
      return null;
    }

    return await response.json() as TypoConsultation;

  } catch (error) {
    console.error("Consultation Error:", error);
    return null;
  }
};
