# *my tdd project notes* #

okay so this is basically what i've done so far, in the need to actually understand what is going on and not just have a folder full of code that works.
I also add this file so I document my thoughts and my proccess, due to late submission and to beat the AI allgations which I do not like.

# 1. setting up the project
first i created my tdd project from scratch instead of just copying someone else's finished repository. I forked a few times, but this time version is fully done by me (with about 14% ai and the help of some classmates.)

I initialized it with npm:
> npm init -y
then i created the folders for the source code and tests:
> mkdir src tests
i installed vitest because i needed a test runner:
> npm install -D vitest
i also added a test script to package.json:
> npm pkg set scripts.test="vitest"
so now i can run the tests with:
> npm test -- --run
the --run part makes vitest run the tests once and exit, instead of staying open in watch mode. The npm test was very annoying it took me a while to write "q" for getting out of it..

i also added a *.gitignore* so i don't upload things like node_modules or macOS metadata to github.

# 2. writing the first exercises
the first functions i worked on were *longestString* and *isPrime*.

# longestString
this function takes two strings and returns whichever one is longer.
observation: i used .trim().length to compare the strings, so spaces at the beginning or end don't count towards the length. (initially I tried to take them out manually, but apparently there is a function for that, #nowIknow)
but i still return the original string, not the trimmed version.

i also used ">=" instead of ">" so that if both strings have the same length, the first string gets returned.

# isPrime
this function checks whether a number is prime.
the logic is:
- if the input isn't a number, throw an error.
- if it isn't an integer or is smaller than 2, return false.
- otherwise, check whether any number from 2 up to the square root divides it evenly.
- if one does, it isn't prime.
- if none do, it is prime.
the square root limit is enough because if a number has a divisor larger than its square root, it must also have a matching divisor smaller than the square root.

# 3. testing the functions
i created tests/example.test.ts and wrote tests for both functions.

for *longestString*, i tested:
- one string being longer than the other;
- both strings having the same length;
- spaces around the strings being ignored when comparing lengths.

for *isPrime*, i tested different cases, including:
- 0 and 1;
- prime numbers like 2, 3 and 5;
- non-prime numbers like 4 and 10;
- larger examples like 49 and 121;
- a decimal number;
- an invalid string input.

for the invalid string test, TypeScript doesn't normally let pass a string to a function that expects a number. i used @ts-expect-error to tell TypeScript that this is intentional because i'm specifically testing invalid input at runtime, this because I initially did it whithout and it did not work so I did some questioning to my agent, and apparently that helps.

# 4. moving the project to TypeScript

after the first exercises worked in JavaScript, i migrated them to TypeScript.
i renamed:
- src/examples.js to src/examples.ts;
- tests/example.test.js to tests/example.test.ts.
then i installed TypeScript:
> npm install -D typescript

i created tsconfig.json and configured it to use strict checking, ES modules and no emitted files.
the important setting here is strict: true, because it makes TypeScript check types more carefully.
BASICALLY, I tell TypeScript how strictly to check my code, what JavaScript features to use, and what to do with the compiled output. - this was confusing but I am getting it.

i also added this script:
> npm pkg set scripts.typecheck="tsc --noEmit"
so i can check the project for TypeScript errors with:
> npm run typecheck
i added types to the function parameters and return values. for example:
> export function longestString(str1: string, str2: string): string
this tells TypeScript that both inputs are strings and the result is also a string.
(this is easy, I just note it down to remember the commands)

# 5. setting up github and commits
i initialized git, connected the local project to my GitHub repository and pushed the work to main.

i also had to deal with the remote repository already having an initial commit, so i fetched the remote changes and rebased my local branch before pushing. - this happened cuz I created the repo with a ReadMe and uhh.. made the files locally. (oopsies)

my commit history shows the project developing in steps instead of everything appearing in one giant commit. I tend to forget that, but I am working on it. #moreCommitment (*comical drums)

some of the commits so far include:
    - chore: initialize TDD project
    - chore: initialize Vitest project and add longestString
    - feat: implement isPrime with unit tests
    - docs: add explanations to functions and tests, a lot of comments i got bored
    - feat: migrate exercises and tests to TypeScript
    - ci: add GitHub Actions workflow

# 6. setting up github actions (CI)
CI means continuous integration. basically, instead of trusting that everything works just because it works on my laptop, github runs checks automatically when i push code.

i created .github/workflows/ci.yml.

the workflow:
1. checks out the repository;
2. sets up Node.js;
3. installs the project dependencies;
4. runs the TypeScript check;
5. runs the tests;
6. sends a report to the Google Apps Script webhook.
the test step creates a JSON report and extracts the number of passed, failed and total tests.
(I did copy this from a classmate, I hope it's fine. I almost used the secret from the non-rel-db class)

the workflow uses a GitHub Actions secret called:
SHEETS_WEBHOOK_URL
i added the Google Apps Script web app URL as the secret in the repository settings.

at first, the notification step failed because the secret was empty. the error showed that curl was receiving an empty URL.
after configuring the secret, i reran the workflow and the run succeeded.

important: this confirms that the webhook request completed successfully. it does not, by itself, prove that a row was actually saved in the spreadsheet. Idon't know if I am up on the screen :(.

# 7. adding eslint (code quality)
the next course topic was code quality and linting, so i added ESLint.
at first, the installation failed because the project had TypeScript 7.0.2, while the version of typescript-eslint npm was trying to install required a TypeScript version below 6.1.0.
 //here, I had to use my agent for help//

instead of forcing npm to ignore the dependency conflict, i installed a compatible TypeScript version:
> npm install -D typescript@^5.9.3
then i installed ESLint and its TypeScript support:
> npm install -D eslint @eslint/js typescript-eslint
i created eslint.config.js with the recommended JavaScript and TypeScript rules.

i also added a lint script to package.json:
> npm pkg set scripts.lint="eslint ."
so now i can run:
> npm run lint

fixing the lint error
#the first lint run found one issue in my test file: as any.
ESLint complained because using any removes the type checking that TypeScript is supposed to provide.

i changed the invalid-input test to use @ts-expect-error instead. this keeps the test intentional without using any.

i also got a Node warning saying that the module type wasn't specified in package.json. since the project uses ES module imports and exports, i set:
> npm pkg set type="module"
that removed the warning. //I am still not 100%sure what this does or how it works. I need to do some more research.

# 8. checks that currently pass
after those changes, i ran all three commands:
> npm run typecheck
> npm run lint
> npm test -- --run
all three completed successfully.

current local results:
- TypeScript: passed;
- ESLint: passed;
- Vitest: 14 tests passed.
so the code i currently have is passing the type check, lint check and existing test suite.
(I was SO proud to see all green)

# 9.actual project
After further discussion with  classmates, and afterproperly understanding the concepts and going through the notion, I an taking the indx, users and posts and implement my own tests.

# 10. the overall idea
the main thing i'm trying to do in this project is not just write functions and then check them at the end.

the TDD process is:
- RED: write a test for something that doesn't work yet and see it fail;
- GREEN: write the simplest implementation that makes the test pass;
- REFACTOR: improve the code without breaking the tests.
then CI repeats the checks automatically when i push to GitHub. so i get feedback both locally and from the remote pipeline.

that's where the project stands right now. not finished, but the basic project, TypeScript setup, tests, GitHub workflow and local linting are in place.