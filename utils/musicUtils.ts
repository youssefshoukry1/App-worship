const NOTES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'G#', 'A', 'Bb', 'B'];

const NOTE_MAP: { [key: string]: string } = {
    'Cb': 'B', 'Db': 'C#', 'Eb': 'Eb', 'Fb': 'E', 'Gb': 'F#', 'Ab': 'G#', 'Bb': 'Bb',
    'C#': 'C#', 'D#': 'Eb', 'F#': 'F#', 'G#': 'G#', 'A#': 'Bb'
};

const normalizeNote = (note: string) => {
    if (!note) return null;
    const n = note.trim();
    if (NOTE_MAP[n]) return NOTE_MAP[n];
    if (NOTES.includes(n)) return n;
    return n; 
};

const getNoteIndex = (note: string) => {
    const normalized = normalizeNote(note);
    if (!normalized) return -1;
    const aliases = [
        ['C', 'B#'],
        ['C#', 'Db'],
        ['D'],
        ['Eb', 'D#'],
        ['E', 'Fb'],
        ['F', 'E#'],
        ['F#', 'Gb'],
        ['G'],
        ['G#', 'Ab'],
        ['A'],
        ['Bb', 'A#'],
        ['B', 'Cb']
    ];
    return aliases.findIndex(group => group.includes(note));
};

export const transposeNote = (note: string, semitones: number) => {
    if (!note) return note;
    const match = note.match(/^([A-Ga-g])(#|b)?(.*)$/);
    if (!match) return note;

    let root = match[1].toUpperCase() + (match[2] || '');
    const suffix = match[3];

    let idx = getNoteIndex(root);
    if (idx === -1) return note;

    let newIdx = (idx + semitones) % 12;
    if (newIdx < 0) newIdx += 12;

    const newRoot = NOTES[newIdx];
    return newRoot + suffix;
};

export const transposeScale = (scale: string, semitones: number) => {
    return transposeNote(scale, semitones);
};

export const transposeChords = (chordsStr: string, semitones: number) => {
    if (!chordsStr) return '';
    const parts = chordsStr.split(/([,\s]+)/);
    const transposedParts = parts.map(part => {
        if (!part.trim() || /^[,\s]+$/.test(part)) return part;
        return transposeNote(part, semitones);
    });
    return transposedParts.join('');
};

export const transposeLyrics = (lyrics: any, semitones: number) => {
    if (!lyrics || !semitones) return lyrics;
    if (typeof lyrics === 'string') {
        return lyrics.replace(/\[(.*?)\]/g, (match: string, chord: string) => {
            return `[${transposeChords(chord, semitones)}]`;
        });
    }
    if (Array.isArray(lyrics)) {
        return lyrics.map(stanza => ({
            ...stanza,
            text: stanza.text.replace(/\[(.*?)\]/g, (match: string, chord: string) => {
                return `[${transposeChords(chord, semitones)}]`;
            })
        }));
    }
    return lyrics;
};
