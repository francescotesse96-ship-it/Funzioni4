function str(stringa) {
    stringa=stringa.replace(/\W/g, "");
    
let reversed= stringa.split('').reverse().join('')

 if(stringa == reversed){
    return true
 }else {
    return false
 }
}

// console.log( str('i topi non avevano nipoti'));
console.log( str('i topi  avevano nipoti'));




