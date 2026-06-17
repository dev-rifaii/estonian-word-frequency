import type { Word } from '../types/types';

export const MOCK_WORDS: Word[] = Array.from({ length: 1000 }, (_, i) => ({
    word: `Word ${i + 1}`,
    form: i % 2 === 0 ? 'nominative' : 'genitive',
    isMainForm: i % 2 === 0,
    mainForm: i % 2 !== 0 ? `Word ${i}` : undefined,
    meanings: [`Meaning ${i + 1}a`, `Meaning ${i + 1}b`],
    type: (['noun', 'verb', 'adjective', 'adverb', 'pronoun', 'preposition', 'conjunction', 'interjection', 'article', 'other'] as const)[i % 10],
    otherForms: [
        { word: `Form ${i + 1}a`, form: 'form A' },
        { word: `Form ${i + 1}b`, form: 'form B' }
    ],
    examples: [
        { sentenceEE: `Näitelause ${i + 1} eesti keeles.`, sentenceEN: `Example sentence ${i + 1} in English.` }
    ],
    level: (['A1', 'A2', 'B1'] as const)[i % 3],
    frequencyIndex: i + 1
}));
