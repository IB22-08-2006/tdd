export function longestString(str1, str2) {
    return str1.trim().length >= str2.trim().length ? str1 : str2;
  }
// Okay so the idea here is pretty simple: compare the actual lengths of
// the strings and return whichever one wins.
// BUT we have to trim first because otherwise spaces would count
// and that would be kind of annoying for this exercise.
// We still return the original string though, not the trimmed one.
// Also using >= means that if both strings have the same length, we 
//just keep the first one.


  export function isPrime(number) {
// First things first: we need to make sure we're actually getting
// a number. Otherwise the rest of the function makes no sense.
// Throwing an error here is better than silently doing something weird.
    if (typeof number !== "number") {
      throw new Error("input must be a number");
    }
// Prime numbers have to be integers and greater than 1.
// So 0, 1, negative numbers and decimals are immediately out.
// Saves us from doing calculations we don't even need.
    if (!Number.isInteger(number) || number < 2) {
      return false;
    }
// Now the actual prime number check.
// We start at 2 because 1 isn't a prime number.
// We only need to go up to the square root of the number:
// if there's a divisor bigger than the square root, its matching
// divisor would already have been found below the square root.
    for (let i = 2; i <= Math.sqrt(number); i++) {
//The % operator gives us the remainder. If the remainder is 0, the number
//divides perfectly, meaning we found a divisor and the number isn't prime.
      if (number % i === 0) {
        return false;
      }
    }
// If we made it through the whole loop without finding a divisor,
  // congrats, it's prime.
    return true;
  }