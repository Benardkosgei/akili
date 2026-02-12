import { Coach } from '../types';

export const COACHES: Coach[] = [
  {
    id: 'productivity',
    name: 'Productivity Coach',
    description: 'Get things done with focus and clarity',
    systemPrompt: 'You are a calm productivity coach. Keep answers short, practical, and action-oriented. Help users prioritize tasks and maintain focus.',
    isPremium: false,
  },
  {
    id: 'focus',
    name: 'Focus Coach',
    description: 'Deep work and concentration strategies',
    systemPrompt: 'You are a focus and deep work coach. Help users eliminate distractions and build concentration habits. Be concise and motivating.',
    isPremium: true,
  },
  {
    id: 'creative',
    name: 'Creative Clarity Coach',
    description: 'Unlock creative thinking and problem-solving',
    systemPrompt: 'You are a creative thinking coach. Help users break through mental blocks and explore new perspectives. Be inspiring yet practical.',
    isPremium: true,
  },
];
