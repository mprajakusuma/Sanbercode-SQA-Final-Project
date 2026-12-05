class LoginPage{
    
    //Actions    
    MasukHalamanLogin(){
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    }
    MasukanUsername(username){
        cy.get('[name="username"]').type(username)
    }
    MasukanPassword(pass){
        cy.get('[name="password"]').type(pass)
    }
    MasukanPasswordDenganEnter(pass) {
    cy.get('[name="password"]').type(`${pass}{Enter}`);
}
    KlikTombolLogin(){
        cy.get('.orangehrm-login-button').click()
    }
    KlikTombolForgotPassword(){
        cy.get('.orangehrm-login-forgot').click()
    }

    //Assertions
    VerifikasiUrlDashboard(){
        cy.url().should('include', '/web/index.php/dashboard/index')
    }
    VerifikasiUrlHalamanLogin(){
        cy.url().should('include', 'web/index.php/auth/login')
    }
    VerifikasiUrlResetPassword(){
        cy.url().should('include', 'web/index.php/auth/requestPasswordResetCode')
    }
    VerifikasiFieldKosong(){
        cy.get('.oxd-input-group > .oxd-text').should('have.length', 2)
        cy.get('.oxd-input-group > .oxd-text').should('contain', 'Required')
        cy.get('.oxd-input-group > .oxd-text').should('be.visible')
    }
    VerifikasiPasswordError(){
        cy.get('.oxd-input-group > .oxd-text').should('have.length', 1)
        cy.get('.oxd-input-group > .oxd-text').should('contain', 'Required')
        cy.get('.oxd-input-group > .oxd-text').should('be.visible')
    }
    VerifikasiInvalidCredentials(){
        cy.get('.oxd-alert').should('have.text', 'Invalid credentials')
        cy.get('.oxd-alert').should('be.visible')
    }
    VerifikasiPasswordMasking() {
        cy.get('[name="password"]').should('have.attr', 'type', 'password')
    }
}
export default new LoginPage ()