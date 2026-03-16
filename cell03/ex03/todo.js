function addlist(){
    let text = prompt("What do you want to add?")
    if (text){
        const task = document.createElement("div");
        task.textContent = text;

        const closeBtn = document.createElement("span");
        closeBtn.textContent = "X";
        closeBtn.className = "closeBtn";

        closeBtn.onclick = function (){
            if (confirm("Delete this TODO?")){
                this.parentElement.remove();
                save();
            }
        }

        task.appendChild(closeBtn);
        document.getElementById("todolist").prepend(task);
        save();
    }
}

// -------------

function save(){
    document.cookie = "todo=" + encodeURIComponent(document.getElementById("todolist").innerHTML) + ";path=/;max-age=" + (7*24*60*60);
}

window.onload = function (){
    let c = null;

    const cookies = document.cookie.split("; ");
    for (let i = 0; i < cookies.length; i++) {
        const parts = cookies[i].split("=");
        if (parts[0] === "todo") {
            c = decodeURIComponent(parts[1]);
            break;
        }
    }

    if (c)
        document.getElementById("todolist").innerHTML = c;


// // ------------------ (fixing my exist button) very hard eh...


    const closeButtons = document.querySelectorAll(".closeBtn");
    closeButtons.forEach(btn => {
        btn.onclick = function () {
            if (confirm("Do you want to delete this?")) {
                this.parentElement.remove();
                save();
            }
        }
    })
}