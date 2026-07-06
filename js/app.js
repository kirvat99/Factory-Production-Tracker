/*
==========================================
Factory Production Tracker
Application
==========================================
*/

document.addEventListener(

    "DOMContentLoaded",

    init

);

async function init(){

    await loadUsers();

    await loadJobs();

    await loadWorkstations();

}

async function loadUsers(){

    const result = await API.getUsers();

    if(!result.success){

        alert(result.message);

        return;

    }

    const dropdown =

        document.getElementById("user");

    dropdown.innerHTML="";

    result.data.forEach(user=>{

        const option =

            document.createElement("option");

        option.value=user.name;

        option.text=user.name;

        dropdown.appendChild(option);

    });

}

async function loadJobs(){

    const result = await API.getJobs();

    if(!result.success){

        alert(result.message);

        return;

    }

    const dropdown =

        document.getElementById("job");

    dropdown.innerHTML="";

    result.data.forEach(job=>{

        const option=

            document.createElement("option");

        option.value=job.job;

        option.text=

            job.job +

            " - " +

            job.client;

        dropdown.appendChild(option);

    });

}

async function loadWorkstations(){

    const result=

        await API.getWorkstations();

    if(!result.success){

        alert(result.message);

        return;

    }

    const dropdown=

        document.getElementById("workstation");

    dropdown.innerHTML="";

    result.data.forEach(ws=>{

        const option=

            document.createElement("option");

        option.value=

            ws.workstation;

        option.text=

            ws.workstation;

        dropdown.appendChild(option);

    });

}