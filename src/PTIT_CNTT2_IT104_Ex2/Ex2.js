"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const score = [8.5, 7.2, 9.0, 6.8, 7.5, 8.0, 6.9, 9.2, 7.8, 8.3];
const average = score.reduce((acc, curr) => acc + curr, 0) / score.length;
console.log(`Average score: ${average.toFixed(2)}`);
//# sourceMappingURL=Ex2.js.map