/* Endings simple JS file for language-switching. */

/**
  * @function setup
  * @description Makes changes to the page based on the availability
  *              of JS. 
  */
function setup() {
    //Add the js class to the body, triggering display/layout changes.
    document.body.classList.add('js');

    //Add the change event to the view radio button set.
    let viewRadios = document.querySelectorAll('input[name="viewLang"]');
    [...viewRadios].forEach((radio) => {
        radio.addEventListener('click', (e) => { changeView(e.target.value) });
    });
    getViewFromStorage();
}


/**
  * @function getViewFromStorage
  * @description Retrieves one of the language designators from the storage value 
  *              "endingsLang". This is then used to configure what content is 
  *              visible on the page.
  */
function getViewFromStorage() {
    let view = localStorage.getItem('endingsView');
    if (view !== null) {
        let ctrl = document.querySelector('input[value="' + view + '"]');
        if (ctrl !== null) {
            ctrl.checked = 'checked';
        }
        //If this page has no content in the stored language, fall back to English.
        if (!changeView(view)) {
            let enCtrl = document.querySelector('input[value="en"]');
            if (enCtrl !== null) {
                enCtrl.checked = 'checked';
            }
            changeView('en');
        }
    }
    else{
        changeView('en');
    }
}

/**
  * @function changeView
  * @description This is passed a view value. If that value is one 
  *              of basic|intermediate|full, then  it uses the value to 
  *              configure a class in the document.body classList.
  * @param {String} view A string that should be equal to 'en', 'fr' or 'ja'. 
  * @return {Boolean} true if the page can be shown in that language.
  */
function changeView(view) {
    console.log(view);
    //Is it a suitable value?
    if ((view.match(/^((en)|(fr)|(ja))$/)) && (document.querySelectorAll('main *[lang="' + view + '"]').length > 0)) {
    console.log(document.querySelectorAll('main *[lang="' + view + '"]').length);
        //Is the page already set to this?
        if (!(document.body.classList.contains(view))) {
            document.body.classList.remove('en', 'fr', 'ja');
            document.body.classList.add(view);
            localStorage.setItem('endingsView', view);
        }
        return true;
    }
    return false;
}

window.addEventListener('load', setup);