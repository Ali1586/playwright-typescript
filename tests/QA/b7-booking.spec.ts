import{test, expect, request} from "@playwright/test"

const BASE_URL= "https://restful-booker.herokuapp.com";

test("skapa och hämta bokning", async ({request}) => {
    const svar= await request.post(BASE_URL+"/booking", { 
        data: {
         "firstname" : "Jim",
         "lastname" : "Brown",
         "totalprice" : 111,
         "depositpaid" : true,
         "bookingdates" : {
         "checkin" : "2018-01-01",
         "checkout" : "2019-01-01"
            },
         "additionalneeds" : "Breakfast"
         }
        });
      expect(svar.status()).toBe(200);
      const data= await svar.json()
      const id= data.bookingid;

    
    const Nyid= await request.get(BASE_URL+"/booking/"+id)
    expect(Nyid.status()).toBe(200);
    const bokning= await Nyid.json();
    expect(bokning.firstname).toBe("Jim")

});


test("skapa bokning och kontrollera alla fält", async ({request}) => {
    const nybo= await request.post(BASE_URL+"/booking", {data:{
        "firstname" : "Jim",
    "lastname" : "Brown",
    "totalprice" : 2000,
    "depositpaid" : false,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
    }})
    expect(nybo.status()).toBe(200);
    const data=await nybo.json();
    const id= data.bookingid;

    const nya= await request.get(BASE_URL+"/booking/"+ id)
    expect(nya.status()).toBe(200);
    const andrasvar= await nya.json();
    expect(andrasvar.firstname).toBe("Jim");
    expect(andrasvar.lastname).toBe("Brown");
    expect(andrasvar.totalprice).toBe(2000);
    expect(andrasvar.depositpaid).toBe(false);
    expect(andrasvar.bookingdates.checkin).toBe("2018-01-01")



})