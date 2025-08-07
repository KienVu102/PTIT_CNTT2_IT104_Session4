"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function handleUnionType(value) {
    if (typeof value === "string") {
        console.log(`${value} có ${value.length} ký tự`);
    }
    else if (typeof value === "number") {
        if (value % 2 === 0) {
            console.log(`${value}` + " là số chẵn");
        }
        else {
            console.log(`${value}` + " là số lẻ");
        }
    }
    else {
        console.log("Kiểu dữ liệu không hợp lệ");
    }
}
handleUnionType('Hello');
handleUnionType(42);
handleUnionType(7);
//# sourceMappingURL=Ex4.js.map