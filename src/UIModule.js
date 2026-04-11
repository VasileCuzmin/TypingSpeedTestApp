var UIModule = (function () {
    var DOMElements = {
        timeLeft,
        wpm,
        wpmChange,
        cpm,
        cpmChange,
        accuracy,
        accuracyChange,
        textInput,
        nameInput,
        content, activeWord,
        modal
    };

    return {
        // UI-related methods would be defined here

        getDOMElements: function () { //returns the DOMElements object
            return DOMElements;
        },
        updateTimeLeft: function (time) { //updates the time left display with the given time
        },
        updateResults: function (results) { //updates the wpm, cpm, and accuracy displays with the values from the results object
        },
        fillModal: function (results) { //fills the modal with the final results from the results object
        },
        showModal: function () { //displays the modal
        },
        inputFocus: function () { //sets the focus to the text input field
        },
        isNameEmpty: function () { //returns true if the name input field is empty, false otherwise
        },
        flagNameInput: function () { //flags the name input field to indicate that it is empty
        },
        spacePressed: function (event) { //returns true if the space key was pressed, false otherwise
        },
        enterPressed: function (event) { //returns true if the enter key was pressed, false otherwise
        },
        emptyInput: function () { //empties the text input field
        },
        getTypedWord: function () { //returns the current value of the text input field
        },
        fillContent: function (words, currentWordIndex) { //fills the content display with the test words and highlights the current word based on the currentWordIndex
        },
        formatWord: function (word, index, currentWordIndex) { //returns the given word formatted as a string of HTML with the appropriate classes based on whether it is the current word, a correct word, or an incorrect word
        },
        setActiveWord: function (active) { //sets the activeWord property to the given active word element      
        },
        deactivateCurrentWord: function () { //removes the active class from the current active word element
        },
        scroll: function () { //scrolls the content display to ensure that the current active word is visible
        }
    };
})();