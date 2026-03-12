function planTrip(){

let city=document.getElementById("city").value;
let plan="";

if(city=="hyderabad"){
plan="Morning: Charminar | Afternoon: Salar Jung Museum | Evening: Tank Bund";
}

else if(city=="vizag"){
plan="Morning: RK Beach | Afternoon: Kailasagiri | Evening: Submarine Museum";
}

else{
plan="Morning: Tirumala Temple | Afternoon: Akasa Ganga | Evening: Kapila Theertham";
}

document.getElementById("result").innerText=plan;

}