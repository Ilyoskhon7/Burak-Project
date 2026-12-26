function palindromCheck(word: string): boolean {
  const reversed: string = word.split("").reverse().join("");

  return word === reversed;
}

console.log(palindromCheck("dad"));

/* Project Standards:
- Logging standards
- Naming standards
  function, method, variable => CAMEL    getHome
  class => PASCAL                        MemberService
  folder => KEBAB
  css => SNAKE                           button_style

  -Error handling
*/
