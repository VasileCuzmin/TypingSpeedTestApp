var eventsModule = (function (dataModule, UIModule, certificateModule, wordsModule) {
    var addEventListeners = function () {
        //chanracter typing event listener

        //click on download button event listener

        //click on restart button event listener
    };

    return {
        init: function (duration, textNumber) { //initializes the event listeners by calling the addEventListeners function
            //fill the list of test words:
            //data module is used to get the list of words for the test based on the provided text number, and then the words module is used to set the list of words for the test
            //start the timer:
            //data module is used to start the timer with the provided duration
            //set the total test time in the UI:
            //UI module is used to update the time left display with the initial duration
            //update time left display every second:
            //data module is used to get the remaining time every second and update the time left display in the UI accordingly
            //move to a new word when the user types a space or presses enter:
            //UI module is used to check for space or enter key presses and get the typed word, and then the words module is used to check if the typed word is correct and move to the next word
            //set active word in the UI:
            //UI module is used to set the active word element in the content display based on the current word index from the words module
            //format the words in the content display:
            //UI module is used to format the words in the content display based on whether they are the current word, correct, or incorrect, using the formatWord method

            //focus the text input field:
            //UI module is used to set the focus to the text input field at the start of the test


            let words = wordsModule.getWords(textNumber);

            dataModule.fillListOfTestWords(textNumber, words);


            addEventListeners();
        }
    };
})(dataModule, UIModule, certificateModule, wordsModule);
