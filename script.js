let approx = (a) => {
  let previous = -1;
  let stepd = 1;
  while(Math.cos(Math.sin(previous+a)+a)-previous > 10**-4 || Math.cos(Math.sin(previous+a)+a)-previous < 0-10**-4) {
    if(Math.cos(Math.sin((previous+stepd)+a)+a)-(previous+stepd) < 0-10**-4) {
      stepd /= 2;
    } else {
      previous += stepd;
    }
  }
  return [previous, Math.sin(previous+a)];
}

function adjustLine(from, to, line){
  var fT = from.offsetTop  + from.offsetHeight/2;
  var tT = to.offsetTop    + to.offsetHeight/2;
  var fL = from.offsetLeft + from.offsetWidth/2;
  var tL = to.offsetLeft   + to.offsetWidth/2;
  var CA   = Math.abs(tT - fT);
  var CO   = Math.abs(tL - fL);
  var H    = Math.sqrt(CA*CA + CO*CO);
  var ANG  = 180 / Math.PI * Math.acos( CA/H );
  if(tT > fT){
      var top  = (tT-fT)/2 + fT;
  }else{
      var top  = (fT-tT)/2 + tT;
  }
  if(tL > fL){
      var left = (tL-fL)/2 + fL;
  }else{
      var left = (fL-tL)/2 + tL;
  }
  if(( fT < tT && fL < tL) || ( tT < fT && tL < fL) || (fT > tT && fL > tL) || (tT > fT && tL > fL)){
    ANG *= -1;
  }
  top-= H/2;
  line.style["-webkit-transform"] = 'rotate('+ ANG +'deg)';
  line.style["-moz-transform"] = 'rotate('+ ANG +'deg)';
  line.style["-ms-transform"] = 'rotate('+ ANG +'deg)';
  line.style["-o-transform"] = 'rotate('+ ANG +'deg)';
  line.style["-transform"] = 'rotate('+ ANG +'deg)';
  line.style.top    = top+'px';
  line.style.left   = left+'px';
  line.style.height = H + 'px';
}

let a = 0;
let progress = 0;
var generating = setInterval(() => {
  let approxV = approx(a);
  document.body.innerHTML += `<div class="point" style="top: calc(50vh + ${approxV[0]*100}px); right: calc(50vw + ${approxV[1]*100}px)"></div>`;
  progress = (a/(2*Math.PI))*50;
  document.getElementById("progress-bar").style.width = Math.round(progress*100)/100+"%";
  if(a >= 2*Math.PI) {
    clearInterval(generating);
    connectLines();
  } else {
    a += (2*Math.PI)/999;
  }
}, 0);

let i = 0;
function connectLines() {
  document.querySelector("h1").innerHTML = "Forming continuous approximation...";
  generating = setInterval(() => {
    var newLine = document.createElement("div");
    newLine.setAttribute("class", "line");
    try {
      adjustLine(document.querySelectorAll(".point")[i], document.querySelectorAll(".point")[i+1], newLine);
      document.body.appendChild(newLine);
    } catch(e) {
      document.querySelector("h1").innerHTML = "Finished";
      document.getElementById("progress-bar").style.backgroundColor = "lime";
      document.getElementById("progress-bar").style.width = "100%";
      clearInterval(generating);
    }
    progress += 50/document.querySelectorAll(".point").length;
    document.getElementById("progress-bar").style.width = Math.round(progress*100)/100+"%";
    i++;
  }, 0);
}