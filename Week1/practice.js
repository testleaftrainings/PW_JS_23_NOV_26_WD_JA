// let companyName=" Testleaf "
// console.log(companyName.trim());

// let companyName="T e s t l e a f"
// //console.log(companyName.replaceAll(" ",""))//Testleaf
// console.log(companyName.replace(/\s/,""))//Te s t l e a f
// console.log(companyName.replace(/\s/g,""))//Testleaf


//'Order ID: #12345-Confirmed'

// let str="Order ID: #12345-Confirmed"

// // console.log(str.substring(11,16)) //using substring

// let splitstrng=(str.split('#'))
// console.log(splitstrng);//[ 'Order ID: ', '12345-Confirmed' ]
//                       //index  0        ,  1
// console.log((splitstrng[1].split("-")[0]))//[ '12345', 'Confirmed' ]


/* function isValid(data){

    return data !==null && data !==undefined && data !==""
    //return true
}

console.log(isValid(0)) */


/* let str1 = 'Testleaf'

console.log('Q'+str1.slice(1)); */


// let st='Automation testing is most important'

// let words= st.split(" ")
// console.log(words);

// let longWord=""


// for(let i=0;i<words.length;i++){

// if(words[i].length>longWord.length){  //10>0
//     longWord =words[i]

// }

// }
// console.log(longWord);


let logs='ERROR: 404 [Time: 12:00] | INFO: Login Success [Time: 12:01] | ERROR: 500 [Time: 12:05]'

let entries=logs.split("|")
//console.log(entries);
/* [
  'ERROR: 404 [Time: 12:00] ',
  ' INFO: Login Success [Time: 12:01] ',
  ' ERROR: 500 [Time: 12:05]'
] */

for(let ent of entries){
    //console.log(ent);

    if(ent.includes("ERROR")){

    const time=ent.match(/\[Time:(.*?)\]/)
    console.log(time[1])
    
    }

    
}






