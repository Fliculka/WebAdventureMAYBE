function Adventure() {
    window.location.href = "second.html";
}
function Home() {
    window.location.href = "home.html";
}
function Forest() {
    window.location.href = "forest-one.html";
}
function Mountain() {
    window.location.href = "mountain-one.html";
}
function BackToChoice() {
    window.location.href = "second.html";
}


function TakeRope() {
    localStorage.setItem("rope", "true");
    document.getElementById("button1").style.display = "none";
    document.getElementById("button2").style.display = "none";
    document.getElementById("disappear1").style.display = "none"; 
}
function TakeFood() {
    localStorage.setItem("food", "true");
    document.getElementById("button2").style.display = "none";
    document.getElementById("button1").style.display = "none";
    document.getElementById("disappear1").style.display = "none";
}
function TakeFood2() {
    localStorage.setItem("food", "true");

    document.getElementById("disappear2").style.display = "none";  
    document.getElementById("disappear3").style.display = "none"; 
}
function Book() {
    window.location.href = "second.html";
    localStorage.setItem("hoe", "false");
}

function climb() {
    let rope = localStorage.getItem("rope");
    
    if (rope === "true")
    {
        document.getElementById("climb").style.display = "inline-block";
        document.getElementById("disappear2").style.display = "none";
    }
    else
    {
        document.getElementById("climb").style.display = "none";
    }
}
function ClimbUp() {
    window.location.href = "mountain-two.html";
}
function House() {
    window.location.href = "house.html";
}
function Structure() {
    window.location.href = "structure.html";
}
function HoeOfGod() {
    localStorage.setItem("hoe", "true");
    document.getElementById("hoe").style.display = "none";
}

function CollectedHoe() {
    let hoe = localStorage.getItem("hoe");
    
    if (hoe === "true")
    {
        document.getElementById("hoeCollected").style.display = "inline-block";
        document.getElementById("hoe").style.display = "none";
    }
    else
    {
        document.getElementById("hoeCollected").style.display = "none";
    }
}
function CollectedFood() {
    let food = localStorage.getItem("food");

    if (food === "true")
    {
        document.getElementById("divDisappear").style.display = "none";
    }
}