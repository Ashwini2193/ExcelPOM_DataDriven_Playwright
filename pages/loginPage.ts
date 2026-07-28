import {Page} from '@playwright/test'

export class loginPage{
    page:Page
    constructor(page:Page){
this.page=page
    }

    async login(uname:string,pass:string){
        await this.page.locator('input[name="username"]').fill(uname);
await this.page.locator('input[name="password"]').fill(pass);
await this.page.locator('button[type="submit"]').click();
    }
}