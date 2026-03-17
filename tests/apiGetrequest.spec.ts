import { test, request, APIRequestContext } from '@playwright/test';

let requestcontext2: APIRequestContext;   // ✔ FIXED TYPE

test.beforeAll("before all test setup ", async () => {
  requestcontext2 = await request.newContext({
    baseURL: "https://restful-booker.herokuapp.com"
  });
});

test("API Get Request Test", async ({ request }) => {
  const response = await request.get("https://restful-booker.herokuapp.com/booking", {
    headers: {
      Accept: "application/json"
    }
  });
  console.log(await response.json());
});

test("API Get Request Test 2", async ({ }) => {
  const apicontext = await request.newContext({
    baseURL: "https://restful-booker.herokuapp.com"
  });
  const response = await apicontext.get("/booking");
  console.log(await response.json());
});

test("API Get Request Test3 ", async ({ }) => {
  const response1 = await requestcontext2.get("/booking");
  console.log(await response1.json());
})
test("API Get Request Test4 ", async ({ }) => {
  const response1 = await requestcontext2.get("/booking/1");
  console.log(await response1.json());
})

//get with the query parameter 

test("API Get Request Test 5", async () => {
  const apiContext = await request.newContext({
    baseURL: "https://restful-booker.herokuapp.com"
  });

  const response = await apiContext.get("/booking?firstname=John&lastname=Smith");
  console.log(await response.json());
});