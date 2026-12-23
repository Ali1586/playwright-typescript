import {test, expect} from "@playwright/test"

const BASE_URL= "https://restful-booker.herokuapp.com/booking";

test ("GET hämtar bokningar", async ({request}) => {
    
    const svar= await request.get(BASE_URL);
    expect(svar.status()).toBe(200);
    const data= await svar.json();
    expect(data.length).toBeGreaterThan(0);

});

test ("GET okänd Id ger 404", async ({request}) => {
    const svar= await request.get(BASE_URL + "/99999");
    expect((svar).status()).toBe(404);



});
