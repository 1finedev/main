const clipboard = [];

/* 
we have to connect to an element on the page 
we have to create a new element to insert into the element we just connected to
we decide to create a p element for every item in our clipboard 
then we insert each of the created p element inside out target connector element 
then the parent of all our items will be the div with the id of history
*/
const createClipboardElement = (text, parent) => {
  const paragraph = document.createElement("p"); // html create a new element <p></p>
  paragraph.textContent = text; // html store the text content in the newly created element <p>{it inserts here}</p>
  parent.appendChild(paragraph); // add the newly created element as one of the child of the parent (the gost div or any element passed in)
};

const printClipboardToPage = () => {
  const historyElement = document.getElementById("history"); // get element by id from html

  /*
        we will cycle through each element in the array store in varaible clipboard on line 1
        This will run line 27 (basically any code we write inside {}) for each item in our collection (array)
        this is an array method just like find, map, unshift, pop, push, at, shift etc
     */
  clipboard.forEach((clip) => {
    /* 
    we will call the function and pass the 2 input data it expects, 
    the item and parent it should append the created element on (our ghost div in the html)
     */
    createClipboardElement(clip, historyElement);
  });
};

const printError = (message) => {
  const errorElement = document.getElementById("error");
  errorElement.textContent = message;
};

// THIS IS THE MAIN ENTRY TO THE FUNCTION

// page loads this function on startup
document.addEventListener("DOMContentLoaded", () => {
  // fnx to print clipboard to the html page  on line 18
  printClipboardToPage();

  // get elements from the html document
  const inputElement = document.getElementById("content");
  const buttonElement = document.getElementById("submit");

  // register a listener for click events on the selected html button
  buttonElement.addEventListener("click", () => {
    const inputText = inputElement.value;

    // check if input value is empty
    if (inputText === "") {
      printError("Input cannot be empty"); // call a function we wrote on line 25 with the input data
      return; // stop processing and exit if we get here
    }

    /*
    loop over each item in the array to find and compare 
    each item in the arry to our target

    It would automatically return the "value" i.e content of the 
    first item it finds that matches the comparison target

    other similar array methods include 
    unshift for adding to the begining of an array 
    pop to remove from the end
    forEach to loop over every item in the array just like find
    findIndex => just like find but returns the index  
    */
    const existing = clipboard.find((item) => item === inputText);

    // if existing contains a value (means we found one that matches)
    if (existing) {
      printError(`${inputText} has already been entered to the clipboard`);
      return;
    }

    // we add to the begining of an array on line 1 called clipboard
    clipboard.unshift(inputText);

    // if we successfully add then we clear the contenent of the inpt on the html page
    inputElement.value = "";

    /* 
    we print all items again to the html page
    it currently has a bug where we do not check for existing elements on the page
    We reprint the whole array instead of just the one we just added

    */
    printClipboardToPage();
  });
});
