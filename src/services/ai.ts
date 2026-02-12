import axios from 'axios';
import {
  AI_PROVIDER,
  OPENAI_API_KEY,
  GITHUB_MODELS_API_KEY,
} from '../config/constants';
import { Message } from '../types';

export const AIService = {
  /**
   * Sends a message to the selected AI provider.
   */
  async sendMessage(
    systemPrompt: string,
    messages: Message[],
    userContext?: string
  ): Promise<string> {
    const apiMessages = messages.map((msg) => ({
      role: msg.role,
      content: msg.content,
    }));

    // Add optional user context for personalization
    const systemMessage = userContext
      ? `${systemPrompt}\n\nUser context: ${userContext}`
      : systemPrompt;

    if (AI_PROVIDER === 'github') {
      return this.sendViaGitHubModels(systemMessage, apiMessages);
    }

    // Default: OpenAI Chat Completions
    return this.sendViaOpenAI(systemMessage, apiMessages);
  },

  /**
   * Sends messages via OpenAI API.
   */
  async sendViaOpenAI(
    systemMessage: string,
    apiMessages: { role: string; content: string }[]
  ): Promise<string> {
    try {
      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-3.5-turbo',
          messages: [{ role: 'system', content: systemMessage }, ...apiMessages],
          max_tokens: 150,
          temperature: 0.7,
        },
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${OPENAI_API_KEY}`,
          },
        }
      );

      return response.data.choices[0].message.content;
    } catch (error: any) {
      console.error('OpenAI API error:', error.response?.data || error.message);
      throw new Error('Failed to get AI response');
    }
  },

  /**
   * Sends messages via GitHub Models API.
   * Note: Only use public models like Meta-Llama or Mistral unless you have access to OpenAI models.
   */
  async sendViaGitHubModels(
    systemMessage: string,
    apiMessages: { role: string; content: string }[]
  ): Promise<string> {
    try {
      const response = await axios.post(
        'https://models.github.ai/inference/chat/completions',
        {
          model: 'openai/gpt-4o', // Public GitHub model
          messages: [{ role: 'system', content: systemMessage }, ...apiMessages],
          max_tokens: 150,
          temperature: 0.7,
        },
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${GITHUB_MODELS_API_KEY}`,
          },
        }
      );

      if (response.data?.choices?.[0]?.message?.content) {
        return response.data.choices[0].message.content;
      }

      console.error('Unexpected GitHub Models response:', response.data);
      throw new Error('Unexpected GitHub Models response format');
    } catch (error: any) {
      console.error(
        'GitHub Models API error:',
        error.response?.data || error.message
      );
      throw new Error('Failed to get AI response');
    }
  },
};