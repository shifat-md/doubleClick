let ok = document.getElementById("ok")
let chobi = 0;

function cngImg(){
    let first = "photos/lightoff.png";
    let second = "photos/on.png";

    if (chobi===0) {
        ok.src = second;
        chobi = 1;
    }else{
        ok.src = first ;
        chobi = 0;
    }
}