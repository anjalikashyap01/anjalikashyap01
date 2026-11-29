# 💫 About Me:
🔭 I’m currently working on: Becoming placement-ready by strengthening DSA, core CS fundamentals, and building solid portfolio projects in web dev + AI/ML. Focused on consistency and real understanding.<br><br>🤝 I’m looking to collaborate on: Meaningful beginner-to-intermediate projects in Java, web development, or AIML where we can build something from scratch and ship it properly. <br><br>🆘 I’m looking for help with: Leveling up problem-solving, writing cleaner code, and understanding system-level concepts deeply. <br><br>🌱 I’m currently learning: Data Structures & Algorithms,  and strengthening my AI/ML foundations step by step. <br><br>💬 Ask me about: Data Structures & Algorithms, Java , web development and AIML fundamentals.<br><br>⚡ Fun fact: My goal is to be among the top performers . I believe in continuous improvement. I may not know everything yet, but I make sure I’m better than I was yesterday .


## 🌐 Socials:
[![LinkedIn](https://img.shields.io/badge/LinkedIn-%230077B5.svg?logo=linkedin&logoColor=white)](https://linkedin.com/in/https://www.linkedin.com/in/anjali-kashyap01) [![email](https://img.shields.io/badge/Email-D14836?logo=gmail&logoColor=white)](mailto:kashyapanjali2005@gmail.com) 

# 💻 Tech Stack:
![C](https://img.shields.io/badge/c-%2300599C.svg?style=flat&logo=c&logoColor=white) ![Java](https://img.shields.io/badge/java-%23ED8B00.svg?style=flat&logo=openjdk&logoColor=white) ![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=flat&logo=html5&logoColor=white) ![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=flat&logo=javascript&logoColor=%23F7DF1E) ![Python](https://img.shields.io/badge/python-3670A0?style=flat&logo=python&logoColor=ffdd54) ![AWS](https://img.shields.io/badge/AWS-%23FF9900.svg?style=flat&logo=amazon-aws&logoColor=white) ![Azure](https://img.shields.io/badge/azure-%230072C6.svg?style=flat&logo=microsoftazure&logoColor=white) ![Heroku](https://img.shields.io/badge/heroku-%23430098.svg?style=flat&logo=heroku&logoColor=white) ![Netlify](https://img.shields.io/badge/netlify-%23000000.svg?style=flat&logo=netlify&logoColor=#00C7B7) ![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=flat&logo=vercel&logoColor=white) ![Render](https://img.shields.io/badge/Render-%46E3B7.svg?style=flat&logo=render&logoColor=white) ![Bootstrap](https://img.shields.io/badge/bootstrap-%238511FA.svg?style=flat&logo=bootstrap&logoColor=white) ![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=flat&logo=fastapi) ![Anaconda](https://img.shields.io/badge/Anaconda-%2344A833.svg?style=flat&logo=anaconda&logoColor=white) ![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=flat&logo=tailwind-css&logoColor=white) ![MySQL](https://img.shields.io/badge/mysql-4479A1.svg?style=flat&logo=mysql&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-%234ea94b.svg?style=flat&logo=mongodb&logoColor=white) ![Adobe](https://img.shields.io/badge/adobe-%23FF0000.svg?style=flat&logo=adobe&logoColor=white) ![Canva](https://img.shields.io/badge/Canva-%2300C4CC.svg?style=flat&logo=Canva&logoColor=white) ![NumPy](https://img.shields.io/badge/numpy-%23013243.svg?style=flat&logo=numpy&logoColor=white) ![Pandas](https://img.shields.io/badge/pandas-%23150458.svg?style=flat&logo=pandas&logoColor=white) ![Matplotlib](https://img.shields.io/badge/Matplotlib-%23ffffff.svg?style=flat&logo=Matplotlib&logoColor=black) ![TensorFlow](https://img.shields.io/badge/TensorFlow-%23FF6F00.svg?style=flat&logo=TensorFlow&logoColor=white) ![Git](https://img.shields.io/badge/git-%23F05033.svg?style=flat&logo=git&logoColor=white) ![GitHub](https://img.shields.io/badge/github-%23121011.svg?style=flat&logo=github&logoColor=white) ![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=flat&logo=docker&logoColor=white)
# 📊 GitHub Stats:
![](https://github-readme-stats.vercel.app/api?username=anjalikashyap01&theme=dark&hide_border=false&include_all_commits=false&count_private=false)<br/>
![](https://nirzak-streak-stats.vercel.app/?user=anjalikashyap01&theme=dark&hide_border=false)<br/>
![](https://github-readme-stats.vercel.app/api/top-langs/?username=anjalikashyap01&theme=dark&hide_border=false&include_all_commits=false&count_private=false&layout=compact)

## 📈 My GitHub Commit Journey

<!-- COMMIT-COUNTER:START -->
![Total Commits](https://img.shields.io/badge/Total%20Commits-Loading-blue?style=for-the-badge&logo=github)
<!-- COMMIT-COUNTER:END -->

const fs = require("fs");

const USERNAME = "anjalikashyap01";
const README_PATH = "README.md";

async function updateCommits() {
    try {
        // 1. Fetch commit count from GitHub
        const url = `https://api.github.com/search/commits?q=author:${USERNAME}&per_page=1`;

        const headers = {
            Accept: "application/vnd.github+json",
            "X-GitHub-Api-Version": "2022-11-28"
        };

        // Token is optional for public search, but useful for API rate limits.
        if (process.env.GITHUB_TOKEN) {
            headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
        }

        const response = await fetch(url, { headers });

        if (!response.ok) {
            const errorBody = await response.text();
            throw new Error(
                `GitHub API Error ${response.status}: ${errorBody}`
            );
        }

        const data = await response.json();
        const total = data.total_count;

        if (typeof total !== "number") {
            throw new Error("GitHub did not return a valid commit count.");
        }

        console.log("GitHub commit count:", total);

        // 2. Read README
        if (!fs.existsSync(README_PATH)) {
            throw new Error("README.md not found in current directory.");
        }

        const readme = fs.readFileSync(README_PATH, "utf8");

        const start = "<!-- COMMIT-COUNTER:START -->";
        const end = "<!-- COMMIT-COUNTER:END -->";

        const startIndex = readme.indexOf(start);
        const endIndex = readme.indexOf(end);

        if (startIndex === -1 || endIndex === -1 || endIndex < startIndex) {
            throw new Error("Commit counter markers are missing or incorrectly ordered in README.md.");
        }

        // 3. Generate badge
        const badge = `![Total Commits](https://img.shields.io/badge/Total%20Commits-${total}-blue?style=for-the-badge&logo=github)`;

        // 4. Replace content between markers
        const updated =
            readme.substring(0, startIndex + start.length) +
            "\n" + badge + "\n" +
            readme.substring(endIndex);

        // 5. Save README
        fs.writeFileSync(README_PATH, updated, "utf8");

        console.log("README updated successfully!");

    } catch (error) {
        console.error("FAILED:", error.message);
        process.exitCode = 1;
    }
}

updateCommits();

### ✍️ Random Dev Quote
![](https://quotes-github-readme.vercel.app/api?type=vetical&theme=dark)

### 🔝 Top Contributed Repo
![](https://github-contributor-stats.vercel.app/api?username=anjalikashyap01&limit=5&theme=shades-of-purple&combine_all_yearly_contributions=true)

---
[![](https://visitcount.itsvg.in/api?id=anjalikashyap01&icon=10&color=10)](https://visitcount.itsvg.in)

<!-- Proudly created with GPRM ( https://gprm.itsvg.in ) -->
