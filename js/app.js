fetch("data/data.json")
.then(res=>res.json())
.then(data=>{

  // Trackers
  const tDiv = document.getElementById("trackerLinks");
  data.trackers.forEach(t => {
    let icon = "";

    if(t.icon === "sheet") {
      icon = `<img src="https://upload.wikimedia.org/wikipedia/commons/3/30/Google_Sheets_logo_%282014-2020%29.svg">`;
    } else if(t.icon === "routine") {
      icon = `<img src="https://routine.zohirrayhan.me/static/icon.png">`;
    } else if(t.icon === "portal") {
      icon = `<img src="https://daffodilvarsity.edu.bd/images/download/d-diuhead.gif">`;
    }

    tDiv.innerHTML += `
      <a class="link-box" target="_blank" href="${t.link}">
        ${icon}${t.name}
      </a>
    `;
  });

  // Quiz
  const qList = document.getElementById("quizList");
  data.quizzes.forEach(q=>{
    qList.innerHTML += `<li>${q.subject}: ${q.dates.join(", ")}</li>`;
  });

  // Announcements
  const aList = document.getElementById("announcementList");
  data.announcements.forEach(a=>{
    aList.innerHTML += `<li>${a}</li>`;
  });

  // Social
  const sList = document.getElementById("socialList");
  data.social.forEach(s=>{
    sList.innerHTML += `
      <li>
        <a target="_blank" href="${s.link}">
          <i class="fa-brands fa-${s.icon}"></i> ${s.name}
        </a>
      </li>
    `;
  });

  // Video data
  window.allowedRolls = data.allowedRolls;
  window.videos = data.videos;
});

function checkAccess(){
  const roll = Number(document.getElementById("rollInput").value);
  const vList = document.getElementById("videoList");
  vList.innerHTML = "";

  if(!allowedRolls.includes(roll)){
    vList.innerHTML = "<li>Access Denied</li>";
    return;
  }

  videos.forEach((v, idx) => {
    vList.innerHTML += `
      <li>
        <a target="_blank" href="${v.link}">
          ${idx + 1}. ${v.title}
        </a>
      </li>
    `;
  });
}
