function handleUnionType(value : string | number): void {
  if (typeof value === "string") {
    console.log(`${value} có ${value.length} ký tự`);
  } else if (typeof value === "number") {
    if (value % 2 === 0) {
      console.log( `${value}` + " là số chẵn");
    } else {
      console.log( `${value}` + " là số lẻ");
    }
  } else {
    console.log("Kiểu dữ liệu không hợp lệ");
  }
}


handleUnionType('Hello');
handleUnionType(42);
handleUnionType(7);