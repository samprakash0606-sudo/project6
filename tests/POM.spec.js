//design pattern


import { test, request } from '@playwright/test'
import PostData from "../data/post.json"

test.describe.serial('API', async () => {
    test('GET Booking id', async ({ request }) => {

        const response = await request.get('https://restful-booker.herokuapp.com/booking')
        const body = await response.json()
        console.log(body)
    })

    test('GET Booking Details', async ({ request }) => {
        const response = await request.get('https://restful-booker.herokuapp.com/booking/3' )
        const body = await response.json()
        console.log(body)
    })


    test('Create Booking Detail', async ({ request }) => {

        const response = await request.post('https://restful-booker.herokuapp.com/booking',
            {
                data: PostData
            }
        )

        const body = await response.json()
        console.log(body)
    })

})