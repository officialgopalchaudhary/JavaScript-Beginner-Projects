function hasSingleAtSymbol(email) {
    // Count how many @ symbols exist
    const count = email.split('@').length - 1;

    if (count === 1 && email.indexOf('@') > 0 && email.indexOf('@') < email.length - 1) {
        console.log("Valid: Contains exactly one @ symbol.");
        return true;
    } else {
        console.log("Invalid: Email must contain exactly one @ symbol.");
        return false;
    }
}

// Test the function
console.log(hasSingleAtSymbol("example@gmail.com"));   
console.log(hasSingleAtSymbol("example@@gmail.com"));  
console.log(hasSingleAtSymbol("examplegmail.com"));    
console.log(hasSingleAtSymbol("examole@gmail@.com"));