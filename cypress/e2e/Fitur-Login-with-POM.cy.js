import LoginPage from "../support/LoginPage"
import LoginData from "../fixtures/LoginData"

describe('Verifikasi Fitur Login OrangeHRM dengan POM', () => {

it('TC-LOG-001 - Login dengan Username dan Password valid', () => {
  LoginPage.MasukHalamanLogin()
  LoginPage.MasukanUsername(LoginData.UsernameValid)
  LoginPage.MasukanPassword(LoginData.PasswordValid)
  LoginPage.KlikTombolLogin()
  LoginPage.VerifikasiUrlDashboard()
  
  // cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  // cy.get('[name="username"]').type('Admin')
  // cy.get('[name="password"]').type('admin123')
  // cy.get('.orangehrm-login-button').click()
  // cy.url().should('include', '/web/index.php/dashboard/index')
  })

it('TC-LOG-002 - Login dengan kedua field (Username & Password) kosong', () => {
  LoginPage.MasukHalamanLogin()
  LoginPage.KlikTombolLogin()
  LoginPage.VerifikasiUrlHalamanLogin()
  LoginPage.VerifikasiFieldKosong()
  
  // cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    // cy.get('[name="username"]')
    // cy.get('[name="password"]')
    // cy.get('.orangehrm-login-button').click()
    // cy.url().should('include', 'web/index.php/auth/login')
    // cy.get('.oxd-input-field-error-message').should('have.length', 2)
    // cy.get('.oxd-input-field-error-message').should('contain', 'Required')
    // cy.get('.oxd-input-field-error-message').should('be.visible')
  })

it('TC-LOG-003 - Login dengan Username Valid dan Password Invalid', () => {
  LoginPage.MasukHalamanLogin()
  LoginPage.MasukanUsername(LoginData.UsernameValid)
  LoginPage.MasukanPassword(LoginData.PasswordInvalid)
  LoginPage.KlikTombolLogin()
  LoginPage.VerifikasiUrlHalamanLogin()
  LoginPage.VerifikasiInvalidCredentials()
  
    
  // cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    // cy.get('[name="username"]').type('Admin')
    // cy.get('[name="password"]').type('4dmin123')
    // cy.get('.orangehrm-login-button').click()
    // cy.url().should('include', 'web/index.php/auth/login')
    // cy.get('.oxd-alert').should('have.text', 'Invalid credentials')
    // cy.get('.oxd-alert').should('be.visible')
  })

it('TC-LOG-004 - Navigasi Halaman "Forgot your password?"', () => {
    LoginPage.MasukHalamanLogin()
    LoginPage.KlikTombolForgotPassword()
    LoginPage.VerifikasiUrlResetPassword()
  
  // cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    // cy.get('.orangehrm-login-forgot').click()
    // cy.url().should('include', 'web/index.php/auth/requestPasswordResetCode')
    })

it('TC-LOG-005 - Login dengan Username Valid dan Password kosong', () => {
  LoginPage.MasukHalamanLogin()
  LoginPage.MasukanUsername(LoginData.UsernameValid)
  LoginPage.KlikTombolLogin()
  LoginPage.VerifikasiUrlHalamanLogin()
  LoginPage.VerifikasiPasswordError()
  
  // cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    // cy.get('[name="username"]').type('Admin')
    // cy.get('[name="password"]')
    // cy.get('.orangehrm-login-button').click()
    // cy.url().should('include', 'web/index.php/auth/login')
    // cy.get('.oxd-input-group > .oxd-text').should('have.length', 1)
    // cy.get('.oxd-input-group > .oxd-text').should('contain', 'Required')
    // cy.get('.oxd-input-group > .oxd-text').should('be.visible')
  })
  
it('TC-LOG-006 - Verifikasi masking karakter pada field Password (karakter tertutup ikon titik/bulat)', () => {
    LoginPage.MasukHalamanLogin()
    LoginPage.MasukanPassword(LoginData.PasswordValid)
    LoginPage.VerifikasiPasswordMasking()
  // cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    // cy.get('[name="username"]')
    // cy.get('[name="password"]').type('admin123')
    // cy.get('[name="password"]').should('have.attr', 'type', 'password')
  })

it('TC-LOG-007 - Login dengan Username tidak terdaftar (Invalid)', () => {
  LoginPage.MasukHalamanLogin()
  LoginPage.MasukanUsername(LoginData.UsernameInvalid)
  LoginPage.MasukanPassword(LoginData.PasswordValid)
  LoginPage.KlikTombolLogin()
  LoginPage.VerifikasiUrlHalamanLogin()
  LoginPage.VerifikasiInvalidCredentials()
  
  // cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    // cy.get('[name="username"]').type('Admiiin')
    // cy.get('[name="password"]').type('admin123')
    // cy.get('.orangehrm-login-button').click()
    // cy.url().should('include', 'web/index.php/auth/login')
    // cy.get('.oxd-alert').should('have.text', 'Invalid credentials')
    // cy.get('.oxd-alert').should('be.visible')
  })

it('TC-LOG-008 - Login menggunakan tombol "Enter")', () => {
  LoginPage.MasukHalamanLogin()
  LoginPage.MasukanUsername(LoginData.UsernameValid)
  LoginPage.MasukanPasswordDenganEnter(LoginData.PasswordValid)
  LoginPage.VerifikasiUrlDashboard()
  
  // cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    // cy.get('[name="username"]').type('Admin')
    // cy.get('[name="password"]').type('admin123{Enter}')
    // cy.url().should('include', '/web/index.php/dashboard/index')
  })
})