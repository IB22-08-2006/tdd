export function longestString(str1, str2) {
    return str1.trim().length >= str2.trim().length ? str1 : str2;
  }

  export function isPrime(number) {
    if (typeof number !== "number") {
      throw new Error("input must be a number");
    }
    if (!Number.isInteger(number) || number < 2) {
      return false;
    }
    for (let i = 2; i <= Math.sqrt(number); i++) {
      if (number % i === 0) {
        return false;
      }
    }
    return true;
  }