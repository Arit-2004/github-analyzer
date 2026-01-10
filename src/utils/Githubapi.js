import axios from 'axios';



const githubapi = axios.create({
    baseURL: "https://api.github.com/users",
    headers: {
        Authorization: `token ${import.meta.env.VITE_GITHUB_TOKEN}`
    },
    

})

const fetchUserName = async (username) => {
    try {
        const response = await githubapi.get(`/${username}`);
        return response.data;

    } catch (error) {
        console.log("Error while calling fetchUserName API" , error)
    }
}

const fetchUserRepos = async (username) => {
    try {
        const response = await githubapi.get(`/${username}/repos`);
        return response.data;
    } catch (error) {
        console.log("Error while calling fetchUserRepos API" , error)
    }
}

console.log("TOKEN VALUE:", import.meta.env.VITE_GITHUB_TOKEN);

export {
    fetchUserName,
    fetchUserRepos
}