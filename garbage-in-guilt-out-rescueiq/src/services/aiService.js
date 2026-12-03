const API_URL = "http://localhost:5000/api/ai";

export const predictFreshness = async (foodData) => {
  try {
    const response = await fetch(`${API_URL}/freshness`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(foodData),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "AI prediction failed");
    }

    return result;
  } catch (error) {
    console.error("FreshGuard error:", error);
    throw error;
  }
};