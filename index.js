// циклдардын турлору>  5 туру бар,5 оо тен цикл
// 1-for 
// 2-for in
// 3-for of
// 4-while
//5-do while


// // Ар бири чыкты
// let number = [2,4,6,8,11]
// for(let i = 0;i<number.length;i++){
//      console.log(number[i]); }


// in колдонулду
// let user = {name:"Baiel", age:17, city: "Jajal-Abad"}
// for (let key in user) {
//     console.log(user[key]);
// }

// of колдонулду АНАН Value
// let result = [10,40,20,70,50,80]
// for (let value of result){
// console.log(value);
// }

// 70 десе чыкпайт (сontinue) колдондум
// let result = [10,40,20,70,50,80]
//  for (let i = 0; i < result.length; i++){
//      if (result [i] ==70)continue;
//     console.log(result[i]);  
//  }

// while колдонулду
// == - эки барабар болсо 2 значениясын текшерет 
// === - кошумча типти дагы текшерет 
// console.log(4!="4"); -  4 менен 4 барабар эмеспи деген суроо  экоо бул туура эмес 
// console.log(4!=="4"); -  бул тен эмеспи деген суроо туура
// console.log(4!="4"); 
// console.log("4"!==4); 
// let  i = 0 
// while( i<5){
//     if(i===3)break;
//     console.log(i);
//     i++;
// }


// let y = 0
// do { 
// //     console.log(y);
// //     y++;
// // }while(false)

// // //    ---
// //     let i =0
// //     while(false){
// //         console.log(i);
// //         i++;

// //     }

// // let box = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20] 
// // let count = 0 
// // for(let i=0;i<box.length;i++){
// //     count++
// //     if(box[i]==17){
// //         console.log(i);
// //         break
// //     }
// // }
// // console.log(count);


// let box = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
// let count = 0;
// function findNumer(target, array) {
//     let left = 0;
//     let right = array.length - 1

//     while (left <= right) {
//         let mid = Math.floor((left + right) / 2)
//         count ++;

//         if (array[mid] == target) {
//             return mid
//         } else if (array[mid] < target) {
//             left = mid + 1
//         }else {
//             right = mid -1
//         }
//     }

// }
// let result = findNumer(10, box)
// console.log(result);
// console.log(count,"count");

 const block = document.querySelector(".block")


for (let i = 0; i<5;i++){
    for(let j =0;j<4;j++){
        block.innerHTML +=`${i+j} <br>`; 
      
        
    }
    block.innerHTML+="<hr>"
 }

let number = [3,5,1,7,9,12,17,14,6,13,18,27,53,2,4,8,10]

function findMax(arr){
    let max = [0]
    for(let value of arr ){
        if(value>max){
            max = value
        }
    }
    console.log(max);
    
}
findMax(number)