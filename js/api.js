/*
==========================================
Factory Production Tracker
API
==========================================
*/

const API = {

    async getUsers(){

        return this.request("getUsers");

    },

    async getJobs(){

        return this.request("getJobs");

    },

    async getWorkstations(){

        return this.request("getWorkstations");

    },

    async request(action){

        try{

            const response = await fetch(

                CONFIG.API_URL +
                "?action=" +
                encodeURIComponent(action)

            );

            if(!response.ok){

                throw new Error(
                    "HTTP " + response.status
                );

            }

            return await response.json();

        }

        catch(err){

            console.error(err);

            return {

                success:false,

                message:err.message

            };

        }

    }

};