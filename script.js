document.addEventListener('DOMContentLoaded', function () {

    const usernameEle = document.querySelector("#username");
    const searchBtn = document.querySelector("#Search");
    const easyCircle = document.querySelector(".easy");
    const mediumCircle = document.querySelector(".medium");
    const hardCircle = document.querySelector(".hard");
    const easylabel = document.querySelector(".easy-label");
    const mediumlabel = document.querySelector(".medium-label");
    const hardlabel = document.querySelector(".hard-label");
    const rank = document.querySelector(".rank");
    const rate = document.querySelector(".rate");
    const solved = document.querySelector(".solved");
    const points = document.querySelector(".points");
    const stats = document.querySelector(".stats");


    async function fetchUserDetails(username) {
        const url = `https://leetcode-stats-api.herokuapp.com/${username}`;
        try {
            searchBtn.textContent = "Searching";
            searchBtn.disabled = true;
            stats.classList.add("hidden");
            let response = await fetch(url);
            if (!response.ok) {
                throw new Error("Unable to fetch user details");
            }
            const data = await response.json();
            console.log(data);
            showInfo(data);

        }
        catch (error) {
            stats.innerHTML = `<p>${error.message}</p>`;
        }
        finally {
            searchBtn.textContent = "Search";
            searchBtn.disabled = false;
        }

    }
    function validateUser(username) {
        if (username.trim === "") {
            alert("Username is Empty");
            return false;
        }
        const regex = /^[a-zA-Z0-9](?:[a-zA-Z0-9-_]{1,14})[a-zA-Z0-9]$/;
        const isMatching = regex.test(username);
        if (!isMatching) {
            alert("Invalid Username");
        }
        return isMatching;
    }
    function showInfo(data) {
        const totalQues = data.totalQuestions;
        const totalEasyQ = data.totalEasy;
        const totalMedQ = data.totalMedium;
        const totalHardQ = data.totalHard;
        const acceptanceRate = data.acceptanceRate;
        const total = data.totalSolved;
        const easy = data.easySolved;
        const medium = data.mediumSolved;
        const hard = data.hardSolved;
        const ranking = data.ranking;
        const contributionpoints = data.contributionPoints;
        updateCircle(totalEasyQ,easy,easyCircle,easylabel);
        updateCircle(totalMedQ,medium,mediumCircle,mediumlabel);
        updateCircle(totalHardQ,hard,hardCircle,hardlabel);

        const hidden = document.querySelector(".hidden");
        hidden.classList.remove("hidden");
        updateCard(total,solved);
        updateCard(ranking,rank);
        updateCard(contributionpoints,points);
        updateCard(acceptanceRate,rate);
       
    }

    function updateCard(value,element){
        element.textContent = ` ${value}`;
    }

    function updateCircle(total,solved,circle,label){
        const percent = (solved/total)*100;
        circle.style.setProperty("--progress-degree",`${percent}%`);
        label.textContent = `${solved}/${total}`
    }

    searchBtn.addEventListener('click', function () {
        
        const username = usernameEle.value;
        if (validateUser(username)) {
            fetchUserDetails(username);
        }
        // {
        //     acceptanceRate:72.41
        //     contributionPoints:29
        //     easySolved:12
        //     hardSolved:0
        //     mediumSolved:12
        //     message:"retrieved"
        //     ranking:3148200
        //     reputation:0
        //     status:"success"
        //     totalEasy:888
        //     totalHard:859
        //     totalMedium:1894
        //     totalQuestions:3641
        //     totalSolved:24
        // }

    });
})