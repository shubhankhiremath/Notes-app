const addbtn = document.querySelector('#addbtn');
const main = document.querySelector('#main');
addbtn.addEventListener('click', () => {
    addnote();
});

const savenote = () => {
    const notes = document.querySelectorAll('.note textarea');
    const data = [];
    notes.forEach((note) => {
        data.push(note.value);
    }) 

    if (data.length === 0) {
        localStorage.removeItem("notes");
    }
    else{
        localStorage.setItem("notes", JSON.stringify(data));
    }



};




const addnote = (text = "") => {
    const note = document.createElement("div");
    note.classList.add("note");
    note.innerHTML = `
        
            <div class="tool">
                <i class="save fa-regular fa-floppy-disk"></i>
                <i class="trash fa-solid fa-trash"></i>
            </div>
            <textarea name="text" id="content">${text}</textarea>
        
    `;

    note.querySelector('.trash').addEventListener('click', () => {
        note.remove();
        savenote();
    });
    note.querySelector('.save').addEventListener('click', () => {
        savenote();
    });
    main.appendChild(note);

    note.querySelector('textarea').addEventListener('focusout', () => {
        savenote();
    });
    savenote();
};
(
    () => {
        const lsnotes = JSON.parse(localStorage.getItem("notes"));
        console.log(lsnotes);
        if (lsnotes === null) {
            addnote();
        }else{
            lsnotes.forEach((lsnote) => {
                addnote(lsnote);
            });
        }


    }
)()