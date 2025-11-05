//to peform an event there are a series of steps

//step 1 - grab the element that will cause the event -- in our case a button press
const button = document.querySelector("#mybutton")

//traditional way

//create an event listener that watches for an event to happen (in our case a click)
//there can be many types of events (click, hover, input change etc) and we will cover these in class or look at the documentation
//give the event listener two values
// 1. event that is raised and the html element that is doing the raising (in our case the button)
// 2. what function is called when the event is raised

//we are going to use our button to hide and unhide the I am full paragraph

//sytnax for event listner is html_element_grabbed.addEventListener(event,function)
// button.addEventListener("click",iamfull)

// //make a function that changes the p tag
// function iamfull(){
//     let hungry = document.querySelector("#hungry")
//     let full = document.querySelector("#full")

//     //I want to remove the hidden attribute from the full p tag and put it in the hungry p tag
//     full.removeAttribute("hidden")
//     //css way to hide
//     hungry.style.display = "none"
// }

//more modern way 
button.addEventListener("click", () => {
    let hungry = document.querySelector("#hungry")
    let full = document.querySelector("#full")

    //I want to remove the hidden attribute from the full p tag and put it in the hungry p tag
    full.removeAttribute("hidden")
    //css way to hide
    hungry.style.display = "none"

})

function displayDate(){
    //Date() is built in to JavaScript to grab the current date and time...very useful
    document.querySelector("#showDate").innerHTML = Date()

}