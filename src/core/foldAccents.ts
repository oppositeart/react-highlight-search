// Combining marks of Latin, Greek, Cyrillic and Vietnamese. Marks of other
// scripts (Devanagari, Japanese…) are in other blocks and are never removed.
const MARKS = /[\u0300-\u036f]+/g;

// A character with its marks; marks alone at the start of the text
const CLUSTERS = /[^\u0300-\u036f][\u0300-\u036f]*|[\u0300-\u036f]+/gu;

// Letters of their own, although they decompose to a letter and a mark: й ї ў
const OWN_LETTERS = /^(?:[иИуУ]\u0306|[іІ]\u0308)/;

// Accented letters that don't decompose
const BASE_LETTERS: Record<string, string> = {
    ł: "l",
    Ł: "L",
    ø: "o",
    Ø: "O",
    đ: "d",
    Đ: "D",
};

export type FoldedText = {
    text: string;
    // Start and end in the original text of every character of text
    starts: number[];
    ends: number[];
};

const foldCluster = (cluster: string) => {
    const decomposed = cluster.normalize("NFD");
    const own = OWN_LETTERS.exec(decomposed);

    if (own) {
        return own[0].normalize("NFC");
    }

    const base = decomposed.replace(MARKS, "").normalize("NFC");

    return BASE_LETTERS[base] || base;
};

// Text without accents, with positions that lead back to the original
export const foldAccents = (original: string): FoldedText => {
    const starts: number[] = [];
    const ends: number[] = [];
    let text = "";
    let start = 0;

    (original.match(CLUSTERS) || []).forEach(cluster => {
        // ASCII without marks, the most common case
        const plain = cluster.length === 1 && cluster < "\u0080";
        const folded = plain ? cluster : foldCluster(cluster);
        const end = start + cluster.length;

        for (let i = 0; i < folded.length; i++) {
            starts.push(start);
            ends.push(end);
        }
        text += folded;
        start = end;
    });

    return { text, starts, ends };
};
