function countWords(str) {
    
    str = str.trim();

    
    if (str === "") {
        return 0;
    }

  
    return str.split(/\s+/).length;
}


console.log(countWords("Salam dünya necəsən")); 

function factorial(n) {
    
    if (n === 0 || n === 1) {
        return 1;
    }

    
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}


console.log(factorial(5)); 



function removeDuplicates(arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
   
    if (result.indexOf(arr[i]) === -1) {
      result.push(arr[i]);
    }
  }
  return result;
}


console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5])); 
