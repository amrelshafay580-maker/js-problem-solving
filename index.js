
// problem 1

// var name = window.prompt('Enter your Name')
// var age = +window.prompt('Enter your Age')
// var birthYear = 2026 - age;
// console.log(`"Hello ${name}! You are ${age} years old and you were born around ${birthYear}"`)

// problem 2

// var egpPrice = +window.prompt('Enter your Price')
// var USDPrice = egpPrice / 47.22;
// var EURPrice = egpPrice / 54.35;
// var GBPPrice = egpPrice / 61.95;
// console.log(`"${egpPrice} EGP = $${USDPrice.toFixed(2)} USD, €${EURPrice.toFixed(2)} EUR, £${GBPPrice.toFixed(2)} GBP"`)

// problem 3

// var number = +window.prompt('Enter your Number')
// if(number % 2 === 0)
// {
//   console.log(`${number} is Even Number`)
// }
// else
// {
//   console.log(`${number} is Odd Number`)
// }

// problem 4

// var hour = +window.prompt('Enter your Hour')
// if( hour < 24 && hour >= 0)
// {
//  if( hour < 12)
//  {
//     console.log('Good morning!')
//  }
//  else if( hour < 18)
//  {
//     console.log('Good afternoon!')
//  }
//  else
//  {
//     console.log('Good evening!')
//  }
// }

// problem 5

// var score1 = +window.prompt('Enter your Score one')
// var score2 = +window.prompt('Enter your Score two')
// var score3 = +window.prompt('Enter your Score three')
// var average = ((score1 + score2 + score3) / 3).toFixed(2);
// if( average >= 50)
// {
//   console.log(`"Average:${average},Status: Pass"`)
// }
// else
// {
//  console.log(`"Average:${average},Status: fail"`)
// }

// problem 6

// var num1 = +window.prompt('Enter your Number one')
// var num2 = +window.prompt('Enter your Number two')
// var operator = window.prompt('Enter your Operator')
// switch(operator)
// {
//   case '+':
//     var result = num1 + num2;
//     console.log(`"${num1} + ${num2} = ${result}"`)
//     break;
//   case '-':
//     var result = num1 - num2;
//     console.log(`"${num1} - ${num2} = ${result}"`)
//     break;
//   case '*':
//     var result = num1 * num2;
//     console.log(`"${num1} * ${num2} = ${result}"`)
//     break;
//   case '/':
//     var result = num1 / num2;
//     console.log(`"${num1} / ${num2} = ${result}"`)
//     break;
//    default:
//     console.log('not available') 
// }

// problem 7

// var num = +window.prompt('Enter your Number')
// for(var i = 1; i<=10 ; i++ )
// {
//   var result = num * i ;
//   console.log(`"${num} x ${i} = ${result}"`)
// }

// problem 8

// var result =""
// for( var i = 2; i<=10 ; i++)
// {
//   if( i % 2 === 0)
//   {
//     result += i ;
//   }
// }
// console.log(`${result}`)

// problem 9

// var result = 1
// for(var i = 5; i>0 ; i--)
// {
//  result *= i;
// }
// console.log(result)

// problem 10

// var n = 0
// var result = 0 
// while(result < 50)
// {
//   n++
//   result = n * n;
// }
// console.log(n)

// problem 11

// var num1 = +window.prompt('Enter your Number one')
// var num2 = +window.prompt('Enter your Number two')
// var temp 
// temp = num1
// num1 = num2 
// num2 = temp
// console.log(`"After swapping: num1=${num1} , num2=${num2}"`)

// problem 12

// var age = +window.prompt('Enter your Age')
// var hasTicket = window.prompt('Is have a Ticket ?')

// if( age >= 18 || hasTicket === 'yes')
// {
//  console.log("Access granted: true")
// }
// else
// {
//  console.log("Access granted: false") 
// }

// problem 13

// var a = +window.prompt('Enter your Number one')
// var b = +window.prompt('Enter your Number two')
// var c = +window.prompt('Enter your Number three')
// if( a >= b)
// {
//  if( a >= c)
//  {
//    console.log(`"Largest number is: ${a}"`)
//  }
//  else
//  {
//     console.log(`"Largest number is: ${c}"`)
//  }
// }
// else if( b >= a)
// {
//  if( b >= c)
//  {
//    console.log(`"Largest number is: ${b}"`)
//  }
//  else
//  {
//     console.log(`"Largest number is: ${c}"`)
//  }
// }
// else
// {
//     console.log(`"Largest number is: ${c}"`)
// }

// problem 14

// var hours = +window.prompt('Enter your Hours')
// var rate = +window.prompt('Enter your Rate')
// if( hours > 40)
// {
//   var salary = rate * 40
//   var overtime 
//   overtime = 1.5 * (hours - 40) * rate 
//   var total = salary + overtime
//   console.log(`"Regular: $${salary}, Overtime: $${overtime}, Total: $${total}"`)
// }
// else
// {
//  var salary = hours * rate
//  console.log(`"Regular: $${salary}, Overtime: $0, Total: $${salary}"`)   
// }

// problem 15

// var weight = +window.prompt('Enter your Weight')
// var height = +window.prompt('Enter your Height')
// var bmi = (weight /(height * height)).toFixed(2);
// if( bmi < 18.5)
// {
//  console.log(`BMI:${bmi}- underWeight`)
// }
// else if( bmi >= 18.5 && bmi < 25)
// {
//   console.log(`"BMI:${bmi}- Normal Weight"`)
// }
// else if( bmi >= 25 && bmi < 30)
// {
//   console.log(`"BMI:${bmi}- OverWeight"`)
// }
// else
// {
//    console.log(`"BMI:${bmi}- ObeseWeight"`) 
// }

// problem 16

// var amount = +window.prompt('Enter your Amount')
// var tax = amount * (10 / 100)
// var final
// if( amount > 100)
// {
//   var disCount = amount * ( 5 / 100)
//    final = (amount + tax) - disCount
//   console.log(`"Subtotal:$${amount}, Tax:$${tax}, Discount:$${disCount}, Final:$${final}"`)
// }
// else
// {
//    final = (amount + tax) 
//    console.log(`"Subtotal:$${amount}, Tax:$${tax}, Discount:$0, Final:$${final}"`) 
// }

// problem 17

// var operation = +window.prompt('Enter your operation')
// var amount = +window.prompt('Enter your Amount')
// var currentBalance = +window.prompt('Enter your Balance')
// var balance_edited
// switch(operation)
// {
//  case 1:
//    console.log(`"Your balance is: $${currentBalance}"`)
//    break;
//  case 2:
//    balance_edited = currentBalance - amount
//    console.log(`"Withdrew $${amount}. New balance: $${balance_edited}"`)
//    break; 
//  case 3:
//    balance_edited = currentBalance + amount
//    console.log(`"Deposited $${amount}. New balance: $${balance_edited}"`)
//    break; 
//    default:
//     console.log('Not available')
// }

// problem 18

// for(var i = 1 ; i<= 100 ; i++)
// {
//   if( i % 3 === 0 && i % 5 === 0 )
//   {
//     console.log('FizzBuzz')
//   }
//   else if( i % 3 === 0)
//   {
//     console.log('Fizz')
//   }
//   else if( i % 5 === 0)
//   {
//     console.log('Buzz')
//   }
//   else
//   {
//     console.log(i)
//   }
// }

// problem 19

// var rows = +window.prompt('Enter your Rows')
// var result =""
// for(var i = 1 ; i<= rows ; i++)
// {
//    for(var j = 0 ; j < i ; j++)
//    {
//      result +="*"
//    }
//     console.log(`${result}`)
//    result =""
// }

// problem 20

// var number = +window.prompt('Enter your Number')
// var array = String(number).split('').map(Number);
// var result =0
// for(var i = 0; i < array.length ; i++)
// {
//    result += array[i]
// }
// console.log(`${result}`)










