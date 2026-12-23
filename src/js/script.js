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

async function main() {
  const { public_repos } = await getData(
    "https://api.github.com/users/marvinobig",
  );
  textContentChanger("repos", public_repos);

  const { total_count } = await getData(
    "https://api.github.com/search/commits?q=author:marvinobig",
  );
  textContentChanger("commits", total_count);
}

main().catch((error) => {
  console.error(error);
});
