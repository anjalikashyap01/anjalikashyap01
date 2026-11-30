
const fs = require("fs");

const USERNAME = "anjalikashyap01";
const README_PATH = "README.md";

async function updateCommits() {
    const url =
        `https://api.github.com/search/commits?q=author:${USERNAME}&sort=committer-date&order=desc&per_page=5`;

    const response = await fetch(url, {
        headers: {
            Accept: "application/vnd.github+json",
            Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
            "X-GitHub-Api-Version": "2022-11-28"
        }
    });

    if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status}`);
    }

    const data = await response.json();
    const totalCommits = data.total_count;

    const commits = data.items.map(commit => {
        const repo = commit.repository.full_name;
        const message = commit.commit.message.split("\n")[0];
        const date = new Date(
            commit.commit.committer.date
        ).toLocaleDateString("en-IN");

        return `- **[${message}](${commit.html_url})**  
  \`${repo}\` · ${date}`;
    });

    const content = commits.length
        ? commits.join("\n\n")
        : "No recent commits found.";

    let readme = fs.readFileSync(README_PATH, "utf8");

    const start = "<!--START_SECTION:recent_commits-->";
    const end = "<!--END_SECTION:recent_commits-->";

    const updatedSection = `${start}\n${content}\n${end}`;

    const regex = new RegExp(
        `${start}[\\s\\S]*?${end}`
    );

    if (!regex.test(readme)) {
        throw new Error("Commit section markers not found!");
    }

    readme = readme.replace(regex, updatedSection);

    const totalStart = "<!--START_SECTION:total_commits-->";
const totalEnd = "<!--END_SECTION:total_commits-->";

const totalSection = `${totalStart}\n**Total Commits: ${totalCommits}**\n${totalEnd}`;

const totalRegex = new RegExp(
    `${totalStart}[\\s\\S]*?${totalEnd}`
);

if (!totalRegex.test(readme)) {
    throw new Error("Total commits section markers not found!");
}

readme = readme.replace(totalRegex, totalSection);
    fs.writeFileSync(README_PATH, readme);

    console.log("README updated successfully!");
}

updateCommits().catch(error => {
    console.error(error);
    process.exit(1);
});
