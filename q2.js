function solution(A, B) {
    const length = A.length;
    const setA = new Set(A);
    const setB = new Set(B);

    if (setA.size !== length || setB.size !== length) {
        return false;
    }

    for (let i = 1; i <= length; i++) {
        if (!setA.has(i) || !setB.has(i)) {
            return false;
        }
    }

    const next = new Map(A.map((a, i) => [a, B[i]]));
    const visited = new Set();
    let current = 1;
    
    for (let i = 0; i < length; i++) {
        if (visited.has(current)) {
            return false;
        }
        visited.add(current);
        current = next.get(current);
    }
    
    return current === 1 && visited.size === length;
}

console.log(solution([3, 1, 2], [2, 3, 1]));