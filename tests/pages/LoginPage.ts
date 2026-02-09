import {Locator, Page} from '@playwright/test'
import { NavigateToLogin } from './NavigateToLogin'


export class  LoginPage extends NavigateToLogin{

     private userName: Locator;
     private password: Locator;
     private LoginButton: Locator; 
    

    constructor( page: Page){
        super(page)
        this.userName = page.getByPlaceholder('Username');

        this.password = page.getByPlaceholder('Password')
        this.LoginButton =page.locator('type=submit')


    }

    async open(){

        await this.navigation('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    }

    async login(username: string, passwordValue: string){
        await this.userName.waitFor({ state: 'visible', timeout: 5000 });

        await this.userName.fill(username);
        await this.password.fill(passwordValue);
        await this.LoginButton.click();
    }


}