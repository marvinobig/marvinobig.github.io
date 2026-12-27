async function getData(url) {
  const data = await fetch(url);

  if (!data.ok) {
    throw new Error(`Response Failed: ${data.status}`);
  }

  return await data.json();
}

function textContentChanger(id, value) {
  const element = document.querySelector(`#${id}`);
  element.textContent = value.toLocaleString("de-DE");;
}

function calculateLanguages(repos) {
  const repoLanguageCount = {}
  const repoLanguages = repos.filter((repo) => {
    return repo.fork !== true
  });

  repoLanguages.forEach((repo) => {
    const language = repo.language;

    if (language !== null) {
      if (!(language in repoLanguageCount)) {
        repoLanguageCount[language] = 1;
      } else {
        repoLanguageCount[language] += 1;
      }
    }
  });

  return Object.entries(repoLanguageCount).sort((a, b) => b[1] - a[1])
}

function renderChips(containerId, names) {
  const container = document.querySelector(`#${containerId}`);
  container.replaceChildren();

  names.forEach((name) => {
    const chip = document.createElement("div");
    chip.className =
      "bg-white w-fit py-3 px-4 rounded-3xl flex gap-2 items-center";

    const dot = document.createElement("span");
    dot.className = "border-2 border-dotted p-2 rounded-full";

    const label = document.createElement("p");
    label.className = "capitalize font-semibold";
    label.textContent = name;

    chip.append(dot, label);
    container.append(chip);
  });
}

function updateProject(project) {
  const article = document.querySelector(`#${project.id}`);
  
  if (!article) return;

  article.querySelector("h3").textContent = project.title;
  article.querySelector(":scope > p").textContent = project.description;

  const link = article.querySelector("a");
  link.href = project.link;
}

async function loadProjects() {
  try {
    const projects = await getData("./src/data/projects.json");
    projects.forEach(updateProject);
  } catch (error) {
    console.error(error);
  }
}

async function loadRepoCount() {
  try {
    const { public_repos } = await getData(
      "https://api.github.com/users/marvinobig",
    );
    textContentChanger("repos", public_repos);
  } catch (error) {
    console.error(error);
  }
}

async function loadCommitCount() {
  try {
    const { total_count } = await getData(
      "https://api.github.com/search/commits?q=author:marvinobig",
    );
    textContentChanger("commits", total_count);
  } catch (error) {
    console.error(error);
  }
}

async function loadLanguages() {
  try {
    const repos = await getData(
      "https://api.github.com/users/marvinobig/repos?per_page=100",
    );
    const languages = calculateLanguages(repos).map(([name]) => name);
    renderChips("repo-languages", languages);
  } catch (error) {
    console.error(error);
  }
}

async function loadSkills() {
  try {
    const skills = await getData("./src/data/skills.json");
    renderChips("skill-chips", skills.map((skill) => skill.skill));
  } catch (error) {
    console.error(error);
  }
}

async function loadProjects() {
  try {
    const projects = await getData("./src/data/projects.json");
    projects.forEach(updateProject);
  } catch (error) {
    console.error(error);
  }
}

function main() {
  loadSkills();
  loadProjects();
  loadRepoCount();
  loadCommitCount();
  loadLanguages();
}

main();