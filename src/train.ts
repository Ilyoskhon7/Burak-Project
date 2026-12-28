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
  folder => KEBAB.                       miol-uchun
  css => SNAKE                           button_style

  -Error handling
*/

/**
    API turlari:

    1. Traditional API
    2. REST API
    3. GraphQL API
    
 */
