var eventsModule = (function (dataModule, UIModule, certificateModule, wordsModule) {
    var addEventListeners = function () {
        //chanracter typing event listener

        //click on download button event listener

        //click on restart button event listener
    };

    return {
        init: function (duration, textNumber) { //initializes the event listeners by calling the addEventListeners function
            addEventListeners();
        }
    };
})(dataModule, UIModule, certificateModule, wordsModule);
