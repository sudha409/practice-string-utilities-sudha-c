const stringUtils = require("./stringUtils.js");
const testStr = "hello world!"

try {
    const capitalizedStr = stringUtils.capitalize(testStr);
    console.log(capitalizedStr);
    const capitalizedStr2 = stringUtils.capitalize();
    console.log(capitalizedStr2);
} catch(err) {
    console.log(err.message);
} finally {
    console.log("\n");
}

try {
    const reversedStr = stringUtils.reverse(testStr);
    console.log(reversedStr);
    const reversedStr2 = stringUtils.reverse("");
    console.log(reversedStr2);
} catch(err) {
    console.log(err.message);
} finally {
    console.log("\n");
}

try {
    const strContainsHello = stringUtils.contains(testStr, "hello");
    console.log(strContainsHello);
    const strContainsHello2 = stringUtils.contains(testStr, "");
    console.log(strContainsHello2);
} catch(err) {
    console.log(err.message);
} finally {
    console.log("\n");
}