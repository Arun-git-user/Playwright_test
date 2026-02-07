import { Page, Locator} from '@playwright/test'
import { CurrentPage } from './CurrentPage'

export class LoginPage extends CurrentPage{

        private userName: Locator;
        private password: Locator;
        private submitButton: Locator;

        constructor(page: Page){
            super(page);
            this.userName=page.getByLabel('username');
            this.password=page.getByLabel('password');
            this.submitButton = page.locator('button',{hasText: "Submit"})

        }

        async login(userNameInput: string, passwordInput: string, ){
            await this.userName.fill('student');
            await this.password.fill('Password123');
            await this.submitButton.click();

        }

        async open(){
            await this.navigate('https://practicetestautomation.com/practice-test-login')
        }

}
