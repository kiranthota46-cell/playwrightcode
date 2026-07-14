const { test, expect } = require("@playwright/test");

test("POST API", async ({ request }) => {
  const postAPIResponse = await request.post(
    "https://restful-booker.herokuapp.com/booking",
    {
      data: {
        firstname: "{{fname}}",
        lastname: "{{lname}}",
        totalprice: 1000,
        depositpaid: true,
        bookingdates: {
          checkin: "2018-01-01",
          checkout: "2019-01-01",
        },
        additionalneeds: "super bowls",
      },
    },
  );
  const postAPIResponseBody = await postAPIResponse.json();
  console.log(postAPIResponseBody);
});
