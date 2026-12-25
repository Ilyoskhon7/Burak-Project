function palindromCheck(word: string): boolean {
  const reversed: string = word.split("").reverse().join("");

  return word === reversed;
}

console.log(palindromCheck("dad"));
