import {Page} from '@playwright/test'

export class NavigateToLogin{

    private page: Page;


    constructor(page: Page){

        this.page = page



    }

    async navigation(url: string){

        await this.page.goto(url)


    }


}