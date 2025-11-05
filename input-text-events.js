//grab the text box
let message = document.querySelector("#message")
let result = document.querySelector("#result")

//typing in a text box, we often grab the attribute called value
//value represents the values that are typed inside the text box
//we want to add an event listener to grab the text while being typed and stick it in results

//we add an event listener to grab data based on the user typing in letters/data one at a time
//each time we type a letter the event fires
//in other words, if message is the one firing off an event each time we type a letter, then we wil need to change the p-id result to the new letters that have been typed

//when we fire off events using this method, we have to have a target to store the results in.
//in our case, the target is the p-id result
//then we can change the targets values

// //traditional way
// message.addEventListener("input",updateResult)

// function updateResult(event){
//     result.textContent = event.target.value
// }

//modern way
message.addEventListener("input", (event) =>{
    result.textContent = event.target.value
})


//we are going to utilize a button press this time to display or grab data
//since we are not real time rendering, we dont have to worry about target...we will actually grab that through the querySelector

//because we are calling a function in the HTML document, we can enclose all of our actions in this function

function displayAgeSalary(){
    //grab our elements...we we use the .value attribute to grab data from the text box
    let age = document.querySelector("#ageInput").value
    let salary = document.querySelector("#salaryInput").value
    let display = document.querySelector("#display")

    //you can also display text in a variety of ways
    //traditional concatonation
    // display.textContent = "Age: " + age + " " + "Salary: " + salary

    //template literal - string that can use the ${} as a way to insert js varibles within a string value
    //it allows you to keep the same formatting and just insert the variables where needed
    display.textContent = `Age: ${age}  Salary: ${salary}`

    //you can also use template literals to add raw html in js to manipulate it
    //thus we can change not only the text but the html layout
    // display.innerHTML = `<ul><li>Age: ${age}</li><li>Salary: ${salary}</li></ul>`
    
}