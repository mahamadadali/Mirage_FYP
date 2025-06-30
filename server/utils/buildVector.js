export function buildVector(items, uniqueKeys) {
    const freqMap = new Map();

    items.flat().forEach(item => {
        freqMap.set(item, (freqMap.get(item) || 0) + 1);
    });

    return uniqueKeys.map(key => freqMap.get(key) || 0);
}

//Think ofis as creating a frequency list of interests.
//items = list of genres/ton thes/contexts for a user.
//uniqueKeys = list of all possible genres/tones/contexts

//Output:  a number array (called a vector) where each number tells how often that user has used a genre/tone/context.
// items = ["romantic", "sad", "romantic"];
//uniqueKeys = ["happy", "sad", "romantic"]
//→ Output = [0, 1, 2]