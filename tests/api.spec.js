import { test, expect } from '@playwright/test';

const postData = require('../Data/PostData.json');
const tokenData = require('../Data/token.json');
const putData = require('../Data/put.json');

var B_id = ""
var BarierToken=""

test.describe.serial('API', () => {

    test('GET Booking id', async ({ request }) => {

        const response = await request.get(
            'https://restful-booker.herokuapp.com/booking'
        )

        const body = await response.json();

        console.log(body);

        expect(response.status()).toBe(200);
    });


    test('GET Booking Details', async ({ request }) => {

        const response = await request.get(
            'https://restful-booker.herokuapp.com/booking/3'
        )

        const body = await response.json();

        console.log(body);

        expect(response.status()).toBe(200);
    })


    test('Create Booking Detail', async ({ request }) => {

        const response = await request.post(
            'https://restful-booker.herokuapp.com/booking',
            {
                headers: {
                    'Content-Type': 'application/json'
                },
                data: postData
            }
        );

        const body = await response.json();

        B_id = body.bookingid;

        console.log('Booking ID:', B_id);
        console.log(body);

        expect(response.status()).toBe(200);
    });


    test('Create Token', async ({ request }) => {

        const response = await request.post(
            'https://restful-booker.herokuapp.com/auth',
            {
                headers: {
                    'Content-Type': 'application/json'
                },
                data: tokenData
            }
        )

        const body = await response.json();

        BarierToken = body.token;

        console.log('Token:', BarierToken);
        console.log(body);

        expect(response.status()).toBe(200);
    })


    test('Update Booking Details', async ({ request }) => {

        const response = await request.put(
            `https://restful-booker.herokuapp.com/booking/${B_id}`,
            {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Cookie': `token=${BarierToken}`
                },
                data: putData
            }
        )

        const body = await response.json();

        console.log(body);

        expect(response.status()).toBe(200);
    })

})