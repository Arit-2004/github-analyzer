export const githubAnalyzer = (user , repos) => {
    console.log("Github Analyzer is called");
    const totalStars = repos.reduce((acc , repo)=> acc + repo.stargazers_count , 0);
    const totalForks = repos.reduce((acc , repo)=> acc + repo.forks_count , 0);

    const totalLanguages = repos.reduce((acc, repo) => {
       if (repo.language) {
          acc[repo.language] = (acc[repo.language] || 0) + 1;
        } 
      return acc;
    }, {});


    const activeRepos = repos.filter(repos => {
        const lastUpdated = new Date(repos.updated_at);
        const limitDate = new Date()
        limitDate.setMonth(limitDate.getMonth() - 6);
        return lastUpdated >= limitDate;
    })

    const score = user.followers * 2 +
                  totalStars * 3 +
                  totalForks * 2 +
                  activeRepos.length *5 +
                  Object.keys(totalLanguages).length * 4

    let level = "";
    if(score < 50){
        level = "Beginner";
    }else if(score >= 50 && score < 150){
        level = "Intermediate";
    }else if(score >= 150 && score < 300){
        level = "Advanced";
    }else if(score >= 300 && score < 500){
        level = "Expert";
    }else{
        level = "Master";
    }

    return {
        totalStars,
        totalForks,
        totalLanguages,
        activeRepos,
        score,
        level
    }              
}