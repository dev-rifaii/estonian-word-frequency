import { EkilexClient } from './ekilex-client.ts';
import fs from 'fs';

const client = new EkilexClient(
    { apiKey: 'changeit' }
);

interface WordDetails {
    word: string;
    type: string[];
    form?: string;
    frequencyIndex: number;
    isMainForm: boolean;
    mainForm: string;
    engMeanings: string[];
}

const words: string[] = fs
    .readFileSync("estonian_words.csv", "utf8")
    .split("\n")
    .slice(1)
    .map((line: string) => line.trim())
    .filter((line: string) => line.length > 0)
    .map((line: string) => line.replace(/^"|"$/g, ""));

// console.log(words);

const wordDetailsMap: Map<string, WordDetails> = new Map();


async function main(): Promise<void> {
    const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
    let c = 0;

    for (const word of words) {
        if (c >= 10) {
            break;
        }
        // console.log("Searching for:", word);

        const details = await client.searchForm(word);
        const mainForm = details[0];
        const isMainForm = mainForm.wordValue === word;

        
        // console.log(details);
        // const mainFormDetails = await client.getWordDetails(mainForm.wordId);
    
        // console.log("Main form details:", mainFormDetails.word.paradigms.flatMap(p => p.forms).map(f => f.value));
        const meaningRes = await client.searchMeaning(mainForm.wordValue, 'eki');
        const uniqueEngMeanings = new Set(meaningRes.results.flatMap(r => r.meaningWords)
        .filter(mw => mw.lang === 'eng')
        .map(it => it.wordValue))
        // .forEach(it => console.log(it));

        const wordDetails: WordDetails = {
            word: word,
            type: ['test'],
            frequencyIndex: c,
            isMainForm: isMainForm,
            mainForm: mainForm.wordValue,
            engMeanings: Array.from(uniqueEngMeanings),
        }

        console.log(wordDetails);
    

        await sleep(1000);
        c++;
    }
}

main().catch(console.error);

// client.searchForm('maja').then(details => {
//     console.log(details);
// });
