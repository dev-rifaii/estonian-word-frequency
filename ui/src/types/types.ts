export interface Word {
    word: string;
    form: string;
    isMainForm: boolean;
    mainForm?: string;
    meanings: string[];
    type: 'noun' | 'verb' | 'adjective' | 'adverb' | 'pronoun' | 'preposition' | 'conjunction' | 'interjection' | 'article' | 'other'
    otherForms: WordForm[];
    examples: ExampleSentence[];
    level?: 'A1' | 'A2' | 'B1';
    frequencyIndex?: number;
}

export interface WordForm {
    word: string;
    form: string;
}

export interface ExampleSentence {
    sentenceEE: string;
    sentenceEN: string;
}