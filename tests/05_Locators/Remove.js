console.log(0 == false);          // true  - boolean -> number, 0 == 0
console.log('' == 0);             // true  - string '' -> 0, 0 == 0
console.log(null == undefined);   // true  - one of the special cases
console.log([] == ![]);            // true  - !![] -> false -> 0; [] -> '' -> 0
console.log(NaN === NaN);          // false - NaN is never equal to anything, even itself
console.log(Object.is(NaN, NaN));  