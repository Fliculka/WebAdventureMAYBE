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
    let shovel = localStorage.getItem("shovel")

    if (hoe === "true" && bucket === "true" && shovel === "true")
    {
        document.getElementById("artefactsCheck2").style.display = "inline-block";
    }

    else if (hoe === "true" && bucket === "true")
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
    let shovel = localStorage.getItem("shovel");

    if (shovel === "true") {
        window.location.href = "good.html";
    }
    else {
        window.location.href = "cave.html";
    }
}
function Bad() {
    window.location.href = "bad.html";
}
function Good() {
    window.location.href = "good.html";
}
function Shovel() {
    localStorage.setItem("shovel", "true");
    document.getElementById("shovel").style.display = "none";
    document.getElementById("shovelNOTcollected").style.display = "none";
    document.getElementById("shovelcollected").style.display = "inline-block";
}
function CaveMain() {
    let shovel = localStorage.getItem("shovel")

    if (shovel === "true")
    {
        document.getElementById("shovel").style.display = "none";
        document.getElementById("shovelNOTcollected").style.display = "none";
        document.getElementById("shovelcollected").style.display = "inline-block";
    }
}
function GoToStranger2() {
    window.location.href = "stranger2.html"
}
function FIGHTGOD() {
    window.location.href = "god.html"
}
function Field() {
    window.location.href = "field.html"
}
function Wheat1() {
    document.getElementById("Wheat1").style.display = "none";
}
function Wheat2() {
    document.getElementById("Wheat2").style.display = "none";
}
function Wheat3() {
    document.getElementById("Wheat3").style.display = "none";
}
function Wheat4() {
    document.getElementById("Wheat4").style.display = "none";
}
function Wheat5() {
    document.getElementById("Wheat5").style.display = "none";
}
function Wheat6() {
    document.getElementById("Wheat6").style.display = "none";
}
function Wheat7() {
    document.getElementById("Wheat7").style.display = "none";
}
function Wheat8() {
    document.getElementById("Wheat8").style.display = "none";
}
function Wheat9() {
    document.getElementById("Wheat9").style.display = "none";
}
function WheatA() {
    document.getElementById("WheatA").style.display = "none";
}
function WheatA1() {
    document.getElementById("WheatA1").style.display = "none";
}
function WheatA2() {
    document.getElementById("WheatA2").style.display = "none";
}
function WheatA3() {
    document.getElementById("WheatA3").style.display = "none";
}
function WheatA4() {
    document.getElementById("WheatA4").style.display = "none";
}
function WheatA5() {
    document.getElementById("WheatA5").style.display = "none";
}
function WheatA6() {
    document.getElementById("WheatA6").style.display = "none";
}
function WheatA7() {
    document.getElementById("WheatA7").style.display = "none";
}
function WheatA8() {
    document.getElementById("WheatA8").style.display = "none";
}
function WheatA9() {
    document.getElementById("WheatA9").style.display = "none";
}
function WheatB() {
    document.getElementById("WheatB").style.display = "none";
}
function WheatB1() {
    document.getElementById("WheatB1").style.display = "none";
}
function WheatB2() {
    document.getElementById("WheatB2").style.display = "none";
}
function WheatB3() {
    document.getElementById("WheatB3").style.display = "none";
}
function WheatB4() {
    document.getElementById("WheatB4").style.display = "none";
}
function WheatB5() {
    document.getElementById("WheatB5").style.display = "none";
}
function WheatB6() {
    document.getElementById("WheatB6").style.display = "none";
}
function WheatB7() {
    document.getElementById("WheatB7").style.display = "none";
}
function WheatB8() {
    document.getElementById("WheatB8").style.display = "none";
}