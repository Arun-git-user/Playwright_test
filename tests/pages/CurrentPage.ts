import { Page } from '@playwright/test';

export class CurrentPage{

    protected page: Page;


constructor(page: Page){
    this.page = page;

}
async navigate(url: string){
    await this.page.goto(url);
}

}