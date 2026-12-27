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

function calculateLanguages(repos, repoLanguageCount) {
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

async function main() {
  const repoLanguageCount = {};
  const { public_repos } = await getData(
    "https://api.github.com/users/marvinobig",
  );
  textContentChanger("repos", public_repos);

  const { total_count } = await getData(
    "https://api.github.com/search/commits?q=author:marvinobig",
  );
  textContentChanger("commits", total_count);

  const repos = await getData(
    "https://api.github.com/users/marvinobig/repos?per_page=100",
  )
  const sortedRepoLanguages = calculateLanguages(repos, repoLanguageCount).map(([name]) => name);
  console.log(sortedRepoLanguages);
  
  renderChips("repo-languages", sortedRepoLanguages);
}

main().catch((error) => {
  console.error(error);
});
