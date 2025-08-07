"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function processInput(input) {
    if (typeof input === "string") {
        if (/^\d+$/.test(input)) {
            const num = Number(input);
            console.log(num * num);
        }
        else {
            const letters = input.replace(/[^a-zA-Z]/g, "");
            console.log(`${letters.length} ký tự chữ cái`);
        }
    }
    else if (typeof input === "number") {
        if (Number.isInteger(input) && input > 1) {
            let isPrime = true;
            for (let i = 2; i <= Math.sqrt(input); i++) {
                if (input % i === 0) {
                    isPrime = false;
                    break;
                }
            }
            if (isPrime) {
                console.log("Là số nguyên tố");
            }
            else {
                console.log("Không phải số nguyên tố");
            }
        }
        else {
            console.log("Không phải số nguyên tố");
        }
    }
    else if (typeof input === "boolean") {
        if (input) {
            console.log("Giá trị là true - tiến hành xử lý");
        }
        else {
            console.log("Giá trị là false - dừng xử lý");
        }
    }
    else {
        console.log("Kiểu dữ liệu không hợp lệ");
    }
}
processInput("123");
processInput("abc123!");
processInput(7);
processInput(8);
//# sourceMappingURL=Ex7.js.map