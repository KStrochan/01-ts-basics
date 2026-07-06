function getFirstElement<T>(arr: T[]): T {
  return arr[0];
}

const firstNum = getFirstElement<number>([1, 2, 3]);           // Поверне тип number (1)
const firstStr = getFirstElement<string>(["a", "b", "c"]);     // Поверне тип string ("a")
const firstBool = getFirstElement<boolean>([true, false, true]); // Поверне тип boolean (true)

console.log(firstNum, firstStr, firstBool);