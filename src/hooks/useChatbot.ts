import axios from "axios";
import { useState } from "react";


export interface Message {
    text: string;
    sender: "user" | "bot";
    isError?: boolean;
}

const useChatbot = () => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const sendMessage = async (message: string) => {
        const trimmed = message.trim();
        if (!trimmed || isLoading) return;

        const newMessages: Message[] = [...messages, { text: trimmed, sender: "user" }];
        setMessages(newMessages);
        setIsLoading(true);

        const apiMessages = newMessages
            .filter((msg) => !msg.isError)
            .map((msg) => ({
                role: msg.sender === "user" ? "user" : "assistant",
                content: msg.text,
            }));

        try {
            const response = await axios.post("https://api.openai.com/v1/chat/completions",
                {
                    model: "gpt-6-luna",
                    messages: apiMessages,
                },
                {
                    headers: {
                        Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`,
                        "Content-Type": "application/json",
                    }
                }

            );
            const botMessage = response.data.choices[0].message.content;
            setMessages(prevMessages => [...prevMessages, { text: botMessage, sender: "bot" }])
        } catch (error) {
            console.error("Error", error)
            setMessages(prevMessages => [
                ...prevMessages,
                {
                    text: "Sorry, something went wrong while generating a response. Please try again.",
                    sender: "bot",
                    isError: true,
                }
            ])
        } finally {
            setIsLoading(false);
        }
    }

    const clearMessages = () => {
        setMessages([]);
    };

    return { messages, sendMessage, isLoading, clearMessages };

}
export default useChatbot;