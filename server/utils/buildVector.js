export function buildVector(items, uniqueKeys) {
    const freqMap = new Map();

    items.flat().forEach(item => {
        freqMap.set(item, (freqMap.get(item) || 0) + 1);
    });

    return uniqueKeys.map(key => freqMap.get(key) || 0);
}
