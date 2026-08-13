     export class LoginPage {

    constructor(page) {
        this.page = page
        this.username = page.locator('#username')
        this.password = page.locator('#password')
        this.button = page.locator('#login')
    }

    async visitUrl() {
        await this.page.goto('https://adactinhotelapp.com/')
    }

    async enterUserName(uname) {
        await this.username.fill(uname) 
    }

    async enterPassword(pword) {
        await this.password.fill(pword)
    }

    async clickButton() {
        await this.button.click()
    }
}


