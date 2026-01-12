fetch("http://localhost:5000/api/skills")
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById("skills-container");

    data.forEach(item => {
      const card = document.createElement("div");
      card.className = "card";

      const title = document.createElement("h2");
      title.innerText = item.category;

      const ul = document.createElement("ul");
      item.skills.forEach(skill => {
        const li = document.createElement("li");
        li.innerText = "✔ " + skill;
        ul.appendChild(li);
      });

      card.appendChild(title);
      card.appendChild(ul);
      container.appendChild(card);
    });
  });

