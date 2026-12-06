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
function TakeRope2() {
    localStorage.setItem("rope", "true");
    document.getElementById("takerope").style.display = "none"; 
    document.getElementById("disappear6").style.display = "none"; 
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
function ForestTwo() {
    window.location.href = "forest-two.html"
}
function ForestThree() {
    window.location.href = "forest-final.html"
}
function ForestMain() {
    let food = localStorage.getItem("food");
    let bearfed = localStorage.getItem("bearfed");

    if (bearfed === "true") {
        document.getElementById("bear").style.display = "none";
        document.getElementById("afterBear").style.display = "inline-block";
        document.getElementById("disappear5").style.display = "none";
    }
    else if (food === "true")
    {
        document.getElementById("bear").style.display = "inline-block";
        document.getElementById("disappear5").style.display = "none";
    }
}
function FeedTheBear() {
    window.location.href = "forest-final.html"
    localStorage.setItem("bearfed", "true");

}
function HolyWaterBucket() {
    localStorage.setItem("bucket", "true");
    document.getElementById("waterBucket").style.display = "none";
}
function BucketCollected() {
    let bucket = localStorage.getItem("bucket");

    if (bucket === "true")
    {
        document.getElementById("waterBucket").style.display = "none";
        document.getElementById("WaterCollected").style.display = "inline-block";
    }
}
function Shed() {
    window.location.href = "shed.html"
}
function ShedMain() {
    let rope = localStorage.getItem("rope")
    let talked = localStorage.getItem("talked")

    if (rope === "true")
    {
        document.getElementById("takerope").style.display = "none";
        document.getElementById("disappear6").style.display = "none";
    }
    
    if (talked === "true")
    {   
        document.getElementById("hole").style.display = "inline-block";
    }
}
function Stranger() {
    let hoe = localStorage.getItem("hoe");
    let bucket = localStorage.getItem("bucket");

    if (hoe === "true" && bucket === "true")
    {
        document.getElementById("artefactsCheck1").style.display = "inline-block";
    }
}
function GoToStranger() {
    window.location.href = "stranger.html"
    localStorage.setItem("talked", "true");
}
function Hole() {
    window.location.href = "hole.html";
}
function Tunnel() {
    window.location.href = "tunnel.html";
}
function TunnelTwo() {
    window.location.href = "tunnel-two.html";
}
function Cave() {
    window.location.href = "cave.html";
}
function Bad() {
    window.location.href = "bad.html";
}
function Good() {
    window.location.href = "good.html";
}