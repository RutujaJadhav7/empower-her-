
const API_BASE_URL = "http://localhost:8080";

export const sendChatMessage = async (message, language = "en") => {
    try {
        const response = await fetch(`${API_BASE_URL}/api/chat`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                message,
                language,
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.error || "Unable to get a response from Sakhi AI."
            );
        }

        return data.reply;

    } catch (error) {
        console.error("Chat API Error:", error);
        throw error;
    }
};
