let selectedType = "github";

const githubBtn = document.getElementById("githubBtn");
const linkedinBtn = document.getElementById("linkedinBtn");
const analyzeBtn = document.getElementById("analyzeBtn");

const urlInput = document.getElementById("urlInput");
const roleInput = document.getElementById("roleInput");
const focusInput = document.getElementById("focusInput");

const scoreBox = document.getElementById("score");
const feedbackBox = document.getElementById("feedback");


// -------- PROFILE TYPE SWITCH --------

githubBtn.onclick = () => switchType("github");
linkedinBtn.onclick = () => switchType("linkedin");

function switchType(type){
  selectedType = type;

  githubBtn.classList.remove("active");
  linkedinBtn.classList.remove("active");

  if(type === "github"){
    githubBtn.classList.add("active");
    urlInput.placeholder = "https://github.com/username";
  }
  else{
    linkedinBtn.classList.add("active");
    urlInput.placeholder = "https://linkedin.com/in/username";
  }
}


// -------- ANALYZE BUTTON --------

analyzeBtn.onclick = async () => {

  const url = urlInput.value.trim();
  const role = roleInput.value.trim();
  const focus = focusInput.value;

  if(!url){
    alert("Enter profile URL");
    return;
  }

  scoreBox.textContent = "...";
  feedbackBox.textContent = "Analyzing profile...";

  try{

    const response = await fetch("http://localhost:5000/analyze",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({url,role,focus,type:selectedType})
    });

    const data = await response.json();

    scoreBox.textContent = data.score + "%";

feedbackBox.textContent =
`
STRONG POINTS
${data.strongPoints.join("\n")}

WEAKNESSES
${data.weaknesses.join("\n")}

PROJECT ANALYSIS
${data.projectFeedback.join("\n")}

IMPROVEMENTS
${data.improvements.join("\n")}

RECOMMENDATIONS
${data.recommendations.join("\n")}
`;

  }
  catch(err){
    feedbackBox.textContent = "Server not running or API error.";
  }
};
