// Auto-generated curated deck for Ophthalmology C2 Reading Trainer.
// Version: v1_core_1000
// Encoding: UTF-8
// Do not edit manually unless you also update the validation report.

import cards from './ophthalmology_c2_cards_v1_core_1000.json';

export type OphthalmologyC2Card = {
  id: string;
  deck: string;
  version: string;
  sort_order: number;
  lesson_week: string;
  module: string;
  category: string;
  subtype: string;
  front_en: string;
  back_ru_native: string;
  usage_note_ru: string;
  example_en: string;
  example_ru: string;
  cloze_en: string;
  cloze_ru_hint: string;
  register: string;
  difficulty: string;
  priority_tags: string[];
  tags: string[];
  exam_tags: string[];
  medical_domain: string;
  ophthalmology_relevance: 'low' | 'medium' | 'high';
  training_modes: string[];
  review_mode: string;
  quality_flags: string[];
  created_at: string;
};

export const ophthalmologyC2Cards = cards as OphthalmologyC2Card[];

export const getCardsByWeek = (week: string) =>
  ophthalmologyC2Cards.filter((card) => card.lesson_week === week);

export const getCardsByModule = (module: string) =>
  ophthalmologyC2Cards.filter((card) => card.module === module);

export const getCardsByTag = (tag: string) =>
  ophthalmologyC2Cards.filter((card) => card.tags.includes(tag) || card.priority_tags.includes(tag));

export const ophthalmologyHighRelevanceCards =
  ophthalmologyC2Cards.filter((card) => card.ophthalmology_relevance === 'high');

export default ophthalmologyC2Cards;
